# BlackBox FastAPI Backend (Scaffold)

This directory contains the FastAPI backend scaffold for **BlackBox**.

## Current Implementation Status
- **Implemented**: Minimal `/health` endpoint and synthetic dataset loading in `app/services/data_loader.py` (`/api/metrics`, `/api/incidents`).
- **Scaffolded (`TODO`)**: Live incident simulation (`/api/simulation`), ML anomaly scoring (`services/anomaly_detector.py`), Gemini AI root-cause investigation (`services/investigation.py`), and automated rollback (`services/recovery.py`).

## Running Locally
```powershell
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
