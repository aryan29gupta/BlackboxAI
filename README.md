# BlackBox — AI-Powered Incident Detection and Root Cause Analysis

BlackBox is a college project demonstrating an AI-powered Site Reliability Engineering (SRE) and DevOps observability platform. It brings together real-time telemetry visualization, anomaly detection, log and commit evidence correlation, and guided recovery in a single dark-themed SaaS interface.

---

## Problem Statement
During production incidents, engineers often waste critical minutes jumping between metric charts, application logs, and recent deployment commits to figure out *what* broke and *why*.

## Objectives
- Provide a clean, commercial-grade SRE dashboard for monitoring core microservices (`Payment Service`, `Inventory Service`, `User Service`).
- Demonstrate how telemetry anomalies, database error logs, and code deployments correlate into a single root-cause narrative.
- Maintain a modular codebase separating the React frontend, synthetic datasets, experimental ML pipeline, and FastAPI backend scaffold.

---

## Technology Stack
- **Frontend (`frontend/`)**: React 19, TypeScript, Vite, Tailwind CSS v4, Framer Motion, Recharts, Lucide React
- **Backend Scaffold (`backend/`)**: Python, FastAPI, Pydantic, Uvicorn
- **ML Experiment (`ml/`)**: Python, Pandas, Scikit-learn (`IsolationForest`), Joblib
- **Prototype / Utilities**: Streamlit (`app.py`), Google Gemini API (`modules/investigation.py`)

---

## Project Structure
```text
Blackbox/
├── frontend/          # Active React + TypeScript SaaS dashboard (primary UI)
├── backend/           # FastAPI backend scaffold (health & synthetic data loaders)
├── ml/                # Experimental Isolation Forest preprocessing, training & evaluation
├── data/              # Synthetic demonstration metrics, logs, commits & incidents
├── docs/              # Architecture, workflow, dataset, ML, API & roadmap docs
├── modules/           # Early Streamlit prototype helper modules
├── app.py             # Early Streamlit prototype entrypoint
└── README.md
```

---

## Dataset Description
All datasets in `data/` are **synthetic demonstration records** simulating a `payment-service` outage triggered by simulated commit `a3f9c21` (*"Optimize payment transaction query"*), which removed a database index and caused slow queries, timeouts, and connection-pool exhaustion. See [docs/dataset_description.md](docs/dataset_description.md).

## Architecture Overview
See [docs/architecture.md](docs/architecture.md) and [docs/system_workflow.md](docs/system_workflow.md) for the end-to-end telemetry ingestion, anomaly detection, evidence correlation, and recovery design.

---

## Current Implementation Status
- **Working**: React frontend (`frontend/`) with Landing, Dashboard, Monitoring, Incidents, and Investigation pages + client-side simulation; synthetic datasets (`data/`); FastAPI `/health` and read-only data loader utilities (`backend/app/services/data_loader.py`).
- **Experimental**: Scikit-learn `IsolationForest` training and evaluation scripts (`ml/`).
- **Scaffolded / Planned**: Backend-driven simulation, live ML scoring endpoint, live Gemini AI investigation endpoint, and automated rollback (`backend/app/services/`).

---

## Running the Existing Frontend
```powershell
cd frontend
npm install
npm run dev
```
Then open the local Vite URL (typically `http://localhost:5173`) in your browser.

---

## Future Enhancements
- Connect the React frontend to the FastAPI backend APIs.
- Wire the trained `IsolationForest` model into live backend anomaly scoring.
- Enable live Google Gemini API root-cause analysis from `backend/app/services/investigation.py`.
