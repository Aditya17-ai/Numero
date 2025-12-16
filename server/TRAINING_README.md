Training palm analysis model (transfer learning)

Overview
--------
This repository contains `train.py`, a transfer-learning training script that trains a multi-task Keras model with:
- a classification head (`class_output`) producing softmax over named labels
- a regression head (`reg_output`) producing a single numeric score (e.g., luck score)

Dataset format
--------------
Provide a CSV with columns: `filename,class_label,score`
- `filename`: relative filename under `--data-dir` (e.g., `img001.jpg`)
- `class_label`: string label for classification
- `score`: numeric value for regression (optional; if missing, 0 is used)

Example layout:

dataset/
  images/
    img001.jpg
    img002.jpg
  labels.csv

`labels.csv` example:

filename,class_label,score
img001.jpg,life_line_clear,7.5
img002.jpg,life_line_broken,3.2

Training
--------
Install dependencies (recommended in a virtualenv):

```bash
python -m venv venv
source venv/bin/activate  # or venv\\Scripts\\activate on Windows
pip install -r requirements.txt
```

Train:

```bash
python train.py --data-dir dataset/images --csv dataset/labels.csv --epochs 20 --out server/model
```

After training you'll have:
- `server/model/model.h5` (best checkpoint)
- `server/model/model_final.h5` (final saved model)
- `server/model/labels.json` (classification labels order)

Convert to TFJS
--------------
Install tensorflowjs converter and convert:

```bash
pip install tensorflowjs
tensorflowjs_converter --input_format=keras server/model/model_final.h5 server/model
```

This will produce `server/model/model.json` and weight files that the server can load for inference.

Notes & tips
--------------
- The training script uses MobileNetV2 as a base; you can change it in `train.py`.
- Consider fine-tuning after initial training by unfreezing some base layers.
- For better model input, use Mediapipe Hands to detect and crop palms before training.
- If your model is classification-only, you can ignore/regard the `score` column as unused.
