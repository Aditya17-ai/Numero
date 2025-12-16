import argparse
import json
import os
from pathlib import Path

import numpy as np
import tensorflow as tf
from tensorflow.keras import layers, models, optimizers, callbacks


def parse_args():
    p = argparse.ArgumentParser(description='Train palm analysis multi-task model')
    p.add_argument('--data-dir', required=True, help='Directory containing images')
    p.add_argument('--csv', required=True, help='CSV file with columns: filename,class_label,score (score optional)')
    p.add_argument('--img-size', type=int, default=224)
    p.add_argument('--batch-size', type=int, default=32)
    p.add_argument('--epochs', type=int, default=10)
    p.add_argument('--out', default='server/model', help='Output directory for model and labels.json')
    p.add_argument('--learning-rate', type=float, default=1e-3)
    return p.parse_args()


def load_metadata(csv_path):
    import pandas as pd
    if not os.path.exists(csv_path):
        raise SystemExit(f"CSV file not found: {csv_path}\nCreate a CSV with columns: filename,class_label,score or pass the correct --csv path")
    df = pd.read_csv(csv_path)
    # Expect columns: filename, class_label, score (score optional)
    if 'filename' not in df.columns or 'class_label' not in df.columns:
        raise SystemExit('CSV must contain filename and class_label columns')
    if 'score' not in df.columns:
        df['score'] = np.nan
    return df


def make_dataset(df, data_dir, img_size, batch_size, classes, shuffle=True):
    filepaths = [str(Path(data_dir) / f) for f in df['filename'].tolist()]
    class_indices = [classes.index(c) for c in df['class_label'].tolist()]
    scores = df['score'].fillna(0).astype(float).tolist()

    ds = tf.data.Dataset.from_tensor_slices((filepaths, class_indices, scores))

    def _load(path, cls, score):
        img = tf.io.read_file(path)
        img = tf.image.decode_jpeg(img, channels=3)
        img = tf.image.resize(img, [img_size, img_size])
        img = tf.cast(img, tf.float32)
        img = tf.keras.applications.mobilenet_v2.preprocess_input(img)
        cls_onehot = tf.one_hot(cls, len(classes))
        return img, {'class_output': cls_onehot, 'reg_output': tf.expand_dims(score, 0)}

    ds = ds.map(_load, num_parallel_calls=tf.data.AUTOTUNE)
    if shuffle:
        ds = ds.shuffle(1024)
    ds = ds.batch(batch_size).prefetch(tf.data.AUTOTUNE)
    return ds


def build_model(img_size, num_classes):
    base = tf.keras.applications.MobileNetV2(include_top=False, input_shape=(img_size, img_size, 3), weights='imagenet')
    base.trainable = False
    x = base.output
    x = layers.GlobalAveragePooling2D()(x)
    x = layers.Dropout(0.3)(x)
    x = layers.Dense(128, activation='relu')(x)

    class_out = layers.Dense(num_classes, activation='softmax', name='class_output')(x)
    reg_out = layers.Dense(1, activation='linear', name='reg_output')(x)

    model = models.Model(inputs=base.input, outputs=[class_out, reg_out])
    return model


def main():
    args = parse_args()
    df = load_metadata(args.csv)

    classes = sorted(df['class_label'].unique().tolist())
    print('Found classes:', classes)

    # simple train/val split
    df = df.sample(frac=1, random_state=42).reset_index(drop=True)
    split = int(len(df) * 0.8)
    train_df = df.iloc[:split]
    val_df = df.iloc[split:]

    train_ds = make_dataset(train_df, args.data_dir, args.img_size, args.batch_size, classes, shuffle=True)
    val_ds = make_dataset(val_df, args.data_dir, args.img_size, args.batch_size, classes, shuffle=False)

    model = build_model(args.img_size, len(classes))
    model.compile(
        optimizer=optimizers.Adam(learning_rate=args.learning_rate),
        loss={'class_output': 'categorical_crossentropy', 'reg_output': 'mse'},
        metrics={'class_output': 'accuracy', 'reg_output': 'mse'}
    )

    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)

    checkpoint = callbacks.ModelCheckpoint(str(out_dir / 'model.h5'), save_best_only=True, monitor='val_class_output_accuracy', mode='max')
    early = callbacks.EarlyStopping(monitor='val_class_output_accuracy', patience=5, mode='max')

    model.fit(train_ds, validation_data=val_ds, epochs=args.epochs, callbacks=[checkpoint, early])

    # Save final model and labels
    model.save(out_dir / 'model_final.h5')
    with open(out_dir / 'labels.json', 'w') as f:
        json.dump(classes, f)

    print('Training complete. Convert to TFJS with tensorflowjs_converter if needed.')


if __name__ == '__main__':
    main()
