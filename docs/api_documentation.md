# BlackBox Backend API Documentation (`backend/`)

> **Status**: Minimal scaffold. Only `/health` and synthetic read-only data loaders (`/api/metrics`, `/api/incidents`) are implemented; simulation, AI investigation, and recovery endpoints return placeholder `TODO` responses.

## Endpoints

| Method | Path | Status | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/health` | Implemented | Returns backend health status and version. |
| `GET` | `/api/metrics` | Implemented (CSV loader) | Returns synthetic metrics from `data/service_metrics.csv` (optional `?service=` filter). |
| `GET` | `/api/incidents` | Implemented (JSON loader) | Returns synthetic incident records from `data/incident_history.json`. |
| `GET` | `/api/incidents/{incident_id}/investigation` | Scaffolded (`TODO`) | Placeholder for Gemini AI root-cause analysis. |
| `GET` | `/api/simulation/status` | Scaffolded (`TODO`) | Placeholder for simulation state. |
| `POST` | `/api/simulation/start` | Scaffolded (`TODO`) | Placeholder for triggering backend anomaly replay. |
