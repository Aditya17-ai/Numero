# Numero Palm Analysis Server (Example)

This small Express server accepts multipart uploads at `/api/analyze-palm` and returns a sample analysis JSON. It's intended as a test endpoint for the mobile app's upload flow.
# Numero Palm Analysis Server (Example)

This small Express server accepts multipart uploads at `/api/analyze-palm` and returns a sample analysis JSON. It's intended as a test endpoint for the mobile app's upload flow.

Quick start:

1. Install dependencies

```bash
cd server
npm install
```

2. Run server

```bash
npm start
```

Replace the analysis logic with your own ML model inference as needed.
Model integration (optional)
1. Place a tfjs LayersModel in `server/model/` (should contain `model.json` + weight files). You can convert a Keras model with the TensorFlowJS converter.
2. Install native TF dependencies (already added in `package.json`): `@tensorflow/tfjs-node` and `sharp`.
3. Restart the server. If a model is detected at `server/model/model.json` the server will attempt to run inference and return the model outputs in the JSON response.

Notes:
- `@tensorflow/tfjs-node` is a native Node package and may require Python and build tools on your system. On Windows, ensure you have the necessary build toolchain or use a prebuilt binary where available.
- The example inference code expects a model that accepts a 224x224 RGB image and outputs a single float or array; adjust preprocessing and mapping in `server/index.js` to match your model.

3. The endpoint will be available at `http://localhost:3333/api/analyze-palm`.

Replace the analysis logic with your own ML model inference as needed.
