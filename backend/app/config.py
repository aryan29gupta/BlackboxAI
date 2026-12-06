"""Configuration settings for the BlackBox FastAPI backend."""

from pathlib import Path
import os

ROOT_DIR = Path(__file__).resolve().parents[2]
DATA_DIR = Path(os.getenv("BLACKBOX_DATA_DIR", ROOT_DIR / "data"))
APP_NAME = "BlackBox API"
APP_VERSION = "0.1.0-scaffold"
