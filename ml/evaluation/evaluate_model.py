"""Experimental evaluation script using precision, recall, and F1-score."""

from pathlib import Path
import joblib
from sklearn.metrics import f1_score, precision_score, recall_score

from ml.preprocessing.preprocess import FEATURE_COLUMNS, load_and_clean

BASE_DIR = Path(__file__).resolve().parents[1]
TEST_CSV = BASE_DIR / "data" / "testing_data.csv"
MODEL_PATH = BASE_DIR / "models" / "isolation_forest.joblib"


def evaluate() -> dict:
    """Evaluate the saved experimental Isolation Forest model on testing_data.csv."""
    if not MODEL_PATH.exists():
        raise FileNotFoundError(
            f"Model not found at {MODEL_PATH}. Run train_isolation_forest.py first."
        )

    bundle = joblib.load(MODEL_PATH)
    model = bundle["model"]
    scaler = bundle["scaler"]

    test_df = load_and_clean(str(TEST_CSV))
    x_test = scaler.transform(test_df[FEATURE_COLUMNS])
    y_true = test_df["label"].astype(int)

    # IsolationForest returns -1 for anomaly and 1 for normal; map to 1 / 0.
    raw_preds = model.predict(x_test)
    y_pred = [1 if pred == -1 else 0 for pred in raw_preds]

    return {
        "precision": float(precision_score(y_true, y_pred, zero_division=0)),
        "recall": float(recall_score(y_true, y_pred, zero_division=0)),
        "f1_score": float(f1_score(y_true, y_pred, zero_division=0)),
        "samples": int(len(y_true)),
    }


if __name__ == "__main__":
    metrics = evaluate()
    print("Experimental Evaluation Metrics:", metrics)
