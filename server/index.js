const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());

const upload = multer({ dest: path.join(__dirname, 'uploads/') });

// Try to load tfjs-node and model if present
let tf = null;
let model = null;
const MODEL_DIR = path.join(__dirname, 'model');
const MODEL_JSON = path.join(MODEL_DIR, 'model.json');

(async () => {
  try {
    // optional: heavy dependency, may take time to install
    tf = require('@tensorflow/tfjs-node');
    if (require('fs').existsSync(MODEL_JSON)) {
      console.log('Loading TF model from', MODEL_JSON);
      model = await tf.loadLayersModel('file://' + MODEL_JSON);
      console.log('Model loaded');
    } else {
      console.log('No model found at', MODEL_JSON, '- server will return sample analysis');
    }
  } catch (e) {
    console.warn('tfjs-node not available or failed to load model. Server will fallback to sample responses.', e.message);
    tf = null;
    model = null;
  }
})();

const fs = require('fs');
const sharp = require('sharp');

// Endpoint accepts a file and tries to run model inference; otherwise returns a sample analysis
app.post('/api/analyze-palm', upload.single('file'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

  // If model is not available, return a sample deterministic response
  if (!model || !tf) {
    const sample = {
      dominantLines: 'Clear Life Line, Distinct Head Line',
      luckScore: 8,
      message: 'Sample server analysis: You have a strong life path and analytical mind. Install a TF model to enable real analysis.'
    };
    return res.json(sample);
  }

  try {
    // Read and preprocess image
    const imgBuffer = fs.readFileSync(req.file.path);
    // Example: decode image and resize to 224x224; adjust based on your model input
    let inputTensor = tf.node.decodeImage(imgBuffer, 3);
    inputTensor = tf.image.resizeBilinear(inputTensor, [224, 224]);
    inputTensor = inputTensor.expandDims(0).toFloat().div(tf.scalar(255));

    // Run inference
    const output = model.predict(inputTensor);
    // Extract numeric output from tensor(s)
    let scores = null;
    if (Array.isArray(output)) {
      // If model returns multiple tensors, concat their data
      scores = Array.from(output[0].dataSync());
    } else if (output.dataSync) {
      scores = Array.from(output.dataSync());
    } else {
      scores = [];
    }

    // If a labels.json file exists in model dir, map outputs to labels
    let labels = null;
    const labelsPath = path.join(MODEL_DIR, 'labels.json');
    if (fs.existsSync(labelsPath)) {
      try { labels = JSON.parse(fs.readFileSync(labelsPath, 'utf8')); } catch (e) { labels = null; }
    }

    // Build a friendly analysis response
    let analysis = {};
    if (labels && labels.length && scores.length === labels.length) {
      // top-3 predictions
      const pairs = labels.map((l, i) => ({ label: l, score: scores[i] }));
      pairs.sort((a,b) => b.score - a.score);
      analysis.top = pairs.slice(0, 3);
      analysis.message = `Top predictions: ${analysis.top.map(t => `${t.label}(${t.score.toFixed(2)})`).join(', ')}`;
      analysis.raw = scores;
    } else if (scores.length === 1) {
      const luckScore = Math.round((scores[0] ?? 0.5) * 10);
      analysis.luckScore = luckScore;
      analysis.message = `Predicted luck score ${luckScore}/10`;
      analysis.raw = scores;
    } else {
      analysis.raw = scores;
      analysis.message = 'Model returned numeric output. Provide labels.json for named outputs.';
    }

    // Cleanup uploaded file
    try { fs.unlinkSync(req.file.path); } catch(e) {}

    return res.json({ dominantLines, luckScore, message, raw: Array.from(scores) });
  } catch (err) {
    console.error('Inference failed', err);
    return res.status(500).json({ error: 'Inference failed', details: err.message });
  }
});

const PORT = process.env.PORT || 3333;
app.listen(PORT, () => console.log(`Palm server listening on ${PORT}`));
