"""Data-loading utilities for synthetic BlackBox datasets."""

import csv
import json
from pathlib import Path

from ..config import DATA_DIR


def load_service_metrics(
    service: str | None = None,
    data_dir: Path = DATA_DIR,
) -> list[dict]:
    """Load synthetic service metrics from data/service_metrics.csv."""
    csv_path = data_dir / "service_metrics.csv"
    if not csv_path.exists():
        raise FileNotFoundError(f"Metrics file not found: {csv_path}")

    with csv_path.open("r", encoding="utf-8") as handle:
        rows = list(csv.DictReader(handle))

    if service:
        rows = [row for row in rows if row.get("service") == service]

    return rows


def load_incident_history(data_dir: Path = DATA_DIR) -> list[dict]:
    """Load synthetic incident history from data/incident_history.json."""
    json_path = data_dir / "incident_history.json"
    if not json_path.exists():
        return []

    with json_path.open("r", encoding="utf-8") as handle:
        return json.load(handle)


def load_deployment_history(data_dir: Path = DATA_DIR) -> list[dict]:
    """Load simulated deployment history from data/deployment_history.json."""
    json_path = data_dir / "deployment_history.json"
    if not json_path.exists():
        return []

    with json_path.open("r", encoding="utf-8") as handle:
        return json.load(handle)
