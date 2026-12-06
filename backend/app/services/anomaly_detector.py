"""Anomaly detector service (scaffolded placeholder)."""


def detect_anomalies(metrics: list[dict]) -> dict:
    """Placeholder for integrating the experimental ML Isolation Forest model."""
    # TODO: Load trained model from ml/models/ and score incoming telemetry windows.
    return {
        "status": "not_implemented",
        "checked_records": len(metrics),
        "anomalies": [],
    }
