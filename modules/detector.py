"""Anomaly detection helpers for BlackBox."""

import pandas as pd
from sklearn.ensemble import IsolationForest


DEFAULT_FEATURES = ["cpu_usage", "memory_usage", "latency_ms", "error_rate"]


def load_metrics(csv_path: str = "data/metrics.csv") -> pd.DataFrame:
    """Load prerecorded system metrics from a CSV file."""
    df = pd.read_csv(csv_path)
    df["timestamp"] = pd.to_datetime(df["timestamp"])
    df = df.sort_values("timestamp").reset_index(drop=True)
    return df


def detect_anomalies_zscore(
    df: pd.DataFrame,
    metric: str = "cpu_usage",
    threshold: float = 1.5,
) -> pd.DataFrame:
    """Flag points whose Z-score exceeds the given threshold."""
    result = df.copy()
    mean = result[metric].mean()
    std = result[metric].std()

    if pd.isna(std) or std == 0:
        result["z_score"] = 0.0
        result["is_anomaly"] = False
        return result

    result["z_score"] = (result[metric] - mean) / std
    result["is_anomaly"] = result["z_score"].abs() > threshold
    return result


def detect_anomalies_isolation_forest(
    df: pd.DataFrame,
    features: list[str] | None = None,
    contamination: float = 0.25,
) -> pd.DataFrame:
    """Flag multivariate anomalies using Scikit-learn IsolationForest."""
    result = df.copy()
    selected_features = features or DEFAULT_FEATURES

    model = IsolationForest(contamination=contamination, random_state=42)
    predictions = model.fit_predict(result[selected_features])

    # IsolationForest outputs -1 for anomalies and 1 for normal points.
    result["is_anomaly"] = predictions == -1
    return result


def get_incident_summary(df: pd.DataFrame, metric: str = "cpu_usage") -> dict:
    """Summarize detected anomalies for display and AI investigation."""
    anomalies = df[df["is_anomaly"]]

    if anomalies.empty:
        return {
            "anomaly_count": 0,
            "total_points": len(df),
            "start_time": None,
            "end_time": None,
            "peak_time": None,
            "peak_value": None,
            "metric": metric,
        }

    peak_idx = anomalies[metric].idxmax()
    return {
        "anomaly_count": int(len(anomalies)),
        "total_points": int(len(df)),
        "start_time": anomalies["timestamp"].min(),
        "end_time": anomalies["timestamp"].max(),
        "peak_time": df.loc[peak_idx, "timestamp"],
        "peak_value": float(df.loc[peak_idx, metric]),
        "metric": metric,
    }
