# Development Roadmap

## Phase 1 — Frontend & Demo Storytelling (Completed)
- Commercial-grade dark SRE React dashboard (`frontend/`) with Landing, Dashboard, Monitoring, Incidents, and Investigation pages.
- Interactive client-side incident simulation and recovery approval flow.
- Consistent synthetic telemetry, log, and commit datasets (`data/`).

## Phase 2 — Backend & ML Integration (In Progress / Scaffolded)
- Connect FastAPI endpoints (`/api/metrics`, `/api/incidents`) to the React frontend.
- Train and serialize the experimental `IsolationForest` model (`ml/`) and wire it into `backend/app/services/anomaly_detector.py`.

## Phase 3 — Live AI Root-Cause Analysis & Recovery (Planned)
- Integrate Google Gemini API in `backend/app/services/investigation.py` using environment-configured keys.
- Add backend-driven incident replay and simulated rollback state persistence.
