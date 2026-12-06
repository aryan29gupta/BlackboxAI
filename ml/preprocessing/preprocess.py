"""Feature preprocessing utilities for experimental BlackBox anomaly detection."""

import pandas as pd
from sklearn.preprocessing import StandardScaler

FEATURE_COLUMNS = ["latency_ms", "error_rate", "cpu_usage", "memory_usage"]


def load_and_clean(csv_path: str) -> pd.DataFrame:
    """Load telemetry CSV and drop rows with missing feature values."""
    df = pd.read_csv(csv_path)
    return df.dropna(subset=FEATURE_COLUMNS).reset_index(drop=True)


def scale_features(
    train_df: pd.DataFrame,
    test_df: pd.DataFrame | None = None,
) -> tuple:
    """Fit a StandardScaler on training features and optionally transform test data."""
    scaler = StandardScaler()
    x_train = scaler.fit_transform(train_df[FEATURE_COLUMNS])

    if test_df is not None:
        x_test = scaler.transform(test_df[FEATURE_COLUMNS])
        return x_train, x_test, scaler

    return x_train, scaler
