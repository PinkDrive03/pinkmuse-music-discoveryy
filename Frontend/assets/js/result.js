const API_BASE = 'http://localhost:4000/api';

function query(name) {
  return new URLSearchParams(window.location.search).get(name);
}

async function loadResult() {
  const sessionId = query('sessionId');
  if (!sessionId) {
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/results/${encodeURIComponent(sessionId)}`);
    if (!res.ok) {
      throw new Error('Result not found');
    }

    const data = await res.json();
    document.getElementById('predictedVibe').textContent = data.vibe;
    document.getElementById('vibeLabel').textContent = `(${data.vibe})`;

    const tracks = data.tracks || [];
    if (tracks[0]) {
      document.getElementById('track1Title').textContent = tracks[0].title;
      document.getElementById('track1Artist').textContent = tracks[0].artist;
    }
    if (tracks[1]) {
      document.getElementById('track2Title').textContent = tracks[1].title;
      document.getElementById('track2Artist').textContent = tracks[1].artist;
    }
    if (tracks[2]) {
      document.getElementById('track3Title').textContent = tracks[2].title;
      document.getElementById('track3Artist').textContent = tracks[2].artist;
    }
  } catch (error) {
    document.getElementById('predictedVibe').textContent = 'Unavailable';
    document.getElementById('vibeLabel').textContent = '(Backend not reachable)';
  }
}

loadResult();
