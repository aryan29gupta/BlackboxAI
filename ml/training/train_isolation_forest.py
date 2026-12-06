"""Experimental Isolation Forest training script for BlackBox telemetry."""

from pathlib import Path
import joblib
from sklearn.ensemble import IsolationForest

from ml.preprocessing.preprocess import load_and_clean, scale_features

BASE_DIR = Path(__file__).resolve().parents[1]
TRAIN_CSV = BASE_DIR / "data" / "training_data.csv"
MODEL_OUT = BASE_DIR / "models" / "isolation_forest.joblib"


def train_model(contamination: float = 0.25, random_state: int = 42) -> Path:
    """Train an experimental Isolation Forest model on synthetic telemetry."""
    train_df = load_and_clean(str(TRAIN_CSV))
    x_train, scaler = scale_features(train_df)

    model = IsolationForest(
        n_estimators=100,
        contamination=contamination,
        random_state=random_state,
    )
    model.fit(x_train)

    MODEL_OUT.parent.mkdir(parents=True, exist_ok=True)
    joblib.dump({"model": model, "scaler": scaler}, MODEL_OUT)
    return MODEL_OUT


if __name__ == "__main__":
    output_path = train_model()
    print(f"Saved experimental model bundle to {output_path}")
