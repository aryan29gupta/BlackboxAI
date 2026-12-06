# BlackBox System Architecture

## Overview
BlackBox is an AI-powered incident detection and root-cause analysis platform designed for microservice observability. The repository is organized into four decoupled layers:

1. **Frontend (`frontend/`) — Implemented (Interactive Demo UI)**
   - React + TypeScript + Vite + Tailwind CSS v4 + Recharts + Framer Motion.
   - Provides Landing, Dashboard, Monitoring, Incidents, and Investigation pages using client-side simulation state.
2. **Backend (`backend/`) — Scaffolded**
   - FastAPI service structure with a minimal `/health` endpoint and synthetic dataset loaders (`/api/metrics`, `/api/incidents`).
   - Simulation, ML scoring, Gemini AI investigation, and rollback endpoints are currently scaffolded with `TODO` markers.
3. **Machine Learning (`ml/`) — Experimental**
   - Offline Scikit-learn `IsolationForest` preprocessing, training, and evaluation scripts operating on synthetic CSVs.
4. **Synthetic Datasets (`data/`) — Implemented (Demo Data)**
   - Prerecorded microservice metrics, structured logs, deployment history, and incident records telling a consistent payment-service failure scenario.

## Target Production Flow
```text
Telemetry & Logs ──▶ FastAPI Ingestion ──▶ ML Anomaly Detector
                                                  │
                                                  ▼
Recovery Workflow ◀── Gemini AI RCA ◀── Log & Commit Correlator
```
