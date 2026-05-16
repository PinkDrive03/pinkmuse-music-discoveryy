const { vibeCatalog } = require('../data/musicCatalog');

const sessions = new Map();

function validatePayload(payload) {
  if (!payload || typeof payload !== 'object') {
    throw new Error('Invalid payload');
  }

  const required = ['age', 'listeningHours', 'platform', 'mood', 'energy'];
  for (const key of required) {
    if (payload[key] === undefined || payload[key] === null || payload[key] === '') {
      throw new Error(`Missing field: ${key}`);
    }
  }
}

function scoreVibes(input) {
  const score = {
    'Dream Pop': 0,
    'Lo-fi Focus': 0,
    'Synthwave Drive': 0,
    'Acoustic Chill': 0
  };

  const activities = Array.isArray(input.activities) ? input.activities : [];

  if (input.mood === 'happy') score['Dream Pop'] += 2;
  if (input.mood === 'chill') score['Acoustic Chill'] += 2;
  if (input.mood === 'sad') score['Lo-fi Focus'] += 2;
  if (input.mood === 'fire') score['Synthwave Drive'] += 3;

  if (input.energy >= 70) score['Synthwave Drive'] += 3;
  if (input.energy <= 35) score['Acoustic Chill'] += 2;
  if (input.energy > 35 && input.energy < 70) score['Dream Pop'] += 2;

  if (activities.includes('study')) score['Lo-fi Focus'] += 3;
  if (activities.includes('gym')) score['Synthwave Drive'] += 3;
  if (activities.includes('relax')) score['Dream Pop'] += 2;
  if (activities.includes('outing')) score['Synthwave Drive'] += 2;

  if (input.platform === 'youtube') score['Synthwave Drive'] += 1;
  if (input.platform === 'spotify') score['Dream Pop'] += 1;
  if (input.platform === 'radio') score['Acoustic Chill'] += 1;

  if (input.listeningHours >= 6) score['Dream Pop'] += 1;
  if (input.age < 18) score['Synthwave Drive'] += 1;

  return score;
}

function selectBestVibe(score) {
  return Object.entries(score).sort((a, b) => b[1] - a[1])[0][0];
}

function createSessionId() {
  return `pm_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

function createPrediction(payload) {
  validatePayload(payload);

  const score = scoreVibes(payload);
  const vibe = selectBestVibe(score);
  const sessionId = createSessionId();

  const result = {
    sessionId,
    vibe,
    tracks: vibeCatalog[vibe],
    createdAt: new Date().toISOString()
  };

  sessions.set(sessionId, result);
  return result;
}

function getPredictionResult(sessionId) {
  return sessions.get(sessionId) || null;
}

module.exports = {
  createPrediction,
  getPredictionResult
};
