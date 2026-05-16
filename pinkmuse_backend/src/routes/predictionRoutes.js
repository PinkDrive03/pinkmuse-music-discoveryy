const express = require('express');
const {
  createPrediction,
  getPredictionResult
} = require('../services/predictionService');

const router = express.Router();

router.post('/predict', (req, res) => {
  try {
    const result = createPrediction(req.body);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/results/:sessionId', (req, res) => {
  const found = getPredictionResult(req.params.sessionId);
  if (!found) {
    res.status(404).json({ message: 'Session not found' });
    return;
  }

  res.json(found);
});

module.exports = router;
