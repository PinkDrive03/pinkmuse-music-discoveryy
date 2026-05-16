# PinkMuse Fullstack Setup

## Folder structure

- `Frontend/pages`: static UI pages (`index.html`, `survey.html`, `result.html`)
- `Frontend/assets/js`: client-side logic and API calls
- `pinkmuse_backend`: Node.js backend (Express API)

## Run backend

```bash
cd pinkmuse_backend
npm install
npm start
```

Backend runs at `http://localhost:4000`.

## Run frontend

Open `Frontend/pages/index.html` in browser (or serve with Live Server).

## API

- `POST /api/predict`: submit survey payload
- `GET /api/results/:sessionId`: fetch predicted vibe + track suggestions
- `GET /health`: health check
