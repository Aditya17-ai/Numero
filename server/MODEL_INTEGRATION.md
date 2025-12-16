Model integration guide

Place a tfjs LayersModel under `server/model/` (the folder should contain `model.json` and weight files).

Steps to prepare a model (Keras -> TFJS):

1) Create or train a Keras model (example below). Save it as `my_model.h5`.

Example Python (create simple model):

```python
# create_model.py
import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers

model = keras.Sequential([
    layers.Input(shape=(224,224,3)),
    layers.Conv2D(8, 3, activation='relu'),
    layers.MaxPool2D(),
    layers.Flatten(),
    layers.Dense(16, activation='relu'),
    layers.Dense(1, activation='sigmoid')
])

model.compile(optimizer='adam', loss='binary_crossentropy')
model.save('my_model.h5')
```

2) Install the TFJS converter (Python):

```bash
pip install tensorflowjs
```

3) Convert the Keras model to TFJS format:

```bash
tensorflowjs_converter --input_format=keras my_model.h5 server/model
```

This will create `server/model/model.json` and weight files.

4) Optionally, create `server/model/labels.json` if your model is classification with N outputs, e.g.:

```json
["line_type_1","line_type_2","line_type_3"]
```

5) Install server dependencies (including `@tensorflow/tfjs-node` and `sharp`) and start server:

```bash
cd server
npm install
npm start
```

Notes:
- `@tensorflow/tfjs-node` is a native package. On Windows you may need Python and build tools or use prebuilt binaries.
- The server expects image input resized to 224x224 and normalized to [0,1]. Adjust server preprocessing if your model expects different input.
- The server maps model outputs to `labels.json` if present. For single-value regression models the server returns `luckScore` (0-10).
