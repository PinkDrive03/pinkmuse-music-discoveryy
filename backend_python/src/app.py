import csv
import random
from pathlib import Path
from typing import Dict, List, Tuple

from flask import Flask, jsonify, request
from flask_cors import CORS

BASE_DIR = Path(__file__).resolve().parent.parent
DATASET_PATH = BASE_DIR / "model" / "pinkvibe_music_dataset_500.csv"

app = Flask(__name__)
CORS(app)

PLATFORM_TO_CODE = {"radio": 0, "spotify": 1, "youtube": 2}
MOOD_TO_CODE = {
    "chill": 0,
    "relaxed": 0,
    "happy": 1,
    "sad": 2,
    "fire": 3,
    "energetic": 3,
    "focused": 4,
}
ACTIVITY_TO_CODE = {
    "study": 0,
    "studying": 0,
    "gym": 1,
    "relax": 2,
    "relaxing": 2,
    "outing": 3,
    "hanging out": 3,
    "commuting": 4,
}

GENRE_LABELS = {0: "Pop", 1: "Rock", 2: "EDM"}
TRACKS = {
    "Pop": [
        {"title": "Dreamline", "artist": "Velvet Youth"},
        {"title": "Glass Hearts", "artist": "Nova Bloom"},
        {"title": "Pink Skyline", "artist": "Mia Sol"},
    ],
    "Rock": [
        {"title": "Midnight Engine", "artist": "Riot Avenue"},
        {"title": "Static Fire", "artist": "Granite Pulse"},
        {"title": "Afterlight", "artist": "North Echo"},
    ],
    "EDM": [
        {"title": "Neon Drift", "artist": "PulseFrame"},
        {"title": "Hyper Bloom", "artist": "Luma Circuit"},
        {"title": "Velocity Kiss", "artist": "Arc Halo"},
    ],
}


class MultiClassPerceptron:
    def __init__(self, n_features: int, n_classes: int, lr: float = 0.05, epochs: int = 40):
        self.n_features = n_features
        self.n_classes = n_classes
        self.lr = lr
        self.epochs = epochs
        self.weights = [[0.0 for _ in range(n_features)] for _ in range(n_classes)]
        self.bias = [0.0 for _ in range(n_classes)]

    def _scores(self, x: List[float]) -> List[float]:
        out = []
        for c in range(self.n_classes):
            s = self.bias[c]
            wc = self.weights[c]
            for i, xv in enumerate(x):
                s += wc[i] * xv
            out.append(s)
        return out

    def predict_one(self, x: List[float]) -> int:
        scores = self._scores(x)
        return max(range(self.n_classes), key=lambda idx: scores[idx])

    def fit(self, X: List[List[float]], y: List[int]) -> None:
        indices = list(range(len(X)))
        for _ in range(self.epochs):
            random.shuffle(indices)
            for idx in indices:
                x_i = X[idx]
                y_true = y[idx]
                y_pred = self.predict_one(x_i)
                if y_pred != y_true:
                    for f in range(self.n_features):
                        delta = self.lr * x_i[f]
                        self.weights[y_true][f] += delta
                        self.weights[y_pred][f] -= delta
                    self.bias[y_true] += self.lr
                    self.bias[y_pred] -= self.lr


model = None
feature_stats: Dict[str, float] = {}


def normalize(value: float, min_v: float, max_v: float) -> float:
    if max_v == min_v:
        return 0.0
    return (value - min_v) / (max_v - min_v)


def build_features(age: float, hours: float, platform_code: int, mood_code: int, activity_code: int, energy_code: int) -> List[float]:
    return [
        normalize(age, feature_stats["age_min"], feature_stats["age_max"]),
        normalize(hours, feature_stats["hours_min"], feature_stats["hours_max"]),
        platform_code / 2.0,
        mood_code / 4.0,
        activity_code / 4.0,
        energy_code / 2.0,
    ]


def load_dataset() -> Tuple[List[List[float]], List[int]]:
    rows = []
    labels = []
    ages = []
    hours = []

    with DATASET_PATH.open("r", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        for row in reader:
            age = float(row["Age"])
            listening_hours = float(row["Listening_hours_per_day"])
            platform_code = int(row["Platform_code"])
            mood_code = int(row["Mood_code"])
            activity_code = int(row["Activity_code"])
            energy_code = int(row["Energy_code"])
            genre_code = int(row["Genre_code"])

            ages.append(age)
            hours.append(listening_hours)
            rows.append([age, listening_hours, platform_code, mood_code, activity_code, energy_code])
            labels.append(genre_code)

    feature_stats["age_min"] = min(ages)
    feature_stats["age_max"] = max(ages)
    feature_stats["hours_min"] = min(hours)
    feature_stats["hours_max"] = max(hours)

    X = [
        build_features(r[0], r[1], int(r[2]), int(r[3]), int(r[4]), int(r[5]))
        for r in rows
    ]
    return X, labels


def train_model() -> Dict[str, float]:
    global model
    X, y = load_dataset()
    model = MultiClassPerceptron(n_features=6, n_classes=3, lr=0.05, epochs=50)
    model.fit(X, y)

    correct = 0
    for i, xi in enumerate(X):
        if model.predict_one(xi) == y[i]:
            correct += 1
    accuracy = correct / len(X)
    return {"samples": len(X), "train_accuracy": round(accuracy, 4)}


def to_energy_code(energy_slider: float) -> int:
    if energy_slider <= 33:
        return 0
    if energy_slider <= 66:
        return 1
    return 2


training_info = train_model()


@app.get("/health")
def health():
    return jsonify({"status": "ok", "training": training_info})


@app.post("/api/predict")
def predict():
    payload = request.get_json(silent=True) or {}

    age = float(payload.get("age", 0))
    hours = float(payload.get("listeningHours", 0))
    platform = str(payload.get("platform", "spotify")).lower()
    mood = str(payload.get("mood", "happy")).lower()

    activities = payload.get("activities", [])
    activity = str(activities[0] if activities else "relax").lower()
    energy = float(payload.get("energy", 50))

    platform_code = PLATFORM_TO_CODE.get(platform, 1)
    mood_code = MOOD_TO_CODE.get(mood, 1)
    activity_code = ACTIVITY_TO_CODE.get(activity, 2)
    energy_code = to_energy_code(energy)

    x = build_features(age, hours, platform_code, mood_code, activity_code, energy_code)
    pred_code = model.predict_one(x)
    genre = GENRE_LABELS[pred_code]

    return jsonify(
        {
            "genre": genre,
            "genreCode": pred_code,
            "tracks": TRACKS[genre],
            "inputUsed": {
                "platformCode": platform_code,
                "moodCode": mood_code,
                "activityCode": activity_code,
                "energyCode": energy_code,
            },
        }
    )


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
