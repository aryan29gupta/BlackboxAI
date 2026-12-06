import json
from pathlib import Path
import pandas as pd

ROOT = Path(__file__).resolve().parents[3]
DATA_DIR = ROOT / "data"

def load_metrics() -> pd.DataFrame:
    path = DATA_DIR / "metrics.csv"
    df = pd.read_csv(path)
    df["timestamp"] = pd.to_datetime(df["timestamp"], errors="coerce")
    df = df.sort_values("timestamp").reset_index(drop=True)
    return df

def load_logs() -> list[dict]:
    path = DATA_DIR / "logs.json"
    with open(path, encoding="utf-8") as f:
        return json.load(f)

def load_commits() -> list[dict]:
    path = DATA_DIR / "commits.json"
    with open(path, encoding="utf-8") as f:
        return json.load(f)