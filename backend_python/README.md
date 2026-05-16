# PinkMuse Perceptron Backend (Python)

## 1) C�i thu vi?n

```bash
python -m pip install -r backend_python/requirements.txt
```

## 2) Ch?y backend

```bash
python backend_python/src/app.py
```

Backend ch?y ? `http://localhost:5000`.

## 3) Ch?y frontend

M? file:
- `pinkmuse_home/code.html`

Lu?ng:
- Home -> Start Your Journey
- Survey -> Create My Music Persona (g?i perceptron API)
- Result -> hi?n th? genre + track t? d? do�n

## Dataset train

- `backend_python/model/pinkvibe_music_dataset_500.csv`

Model train khi server kh?i d?ng. Endpoint ki?m tra:
- `GET /health`
- `POST /api/predict`
