"""Incidents router (reads synthetic incident history; investigation is scaffolded)."""

from fastapi import APIRouter, HTTPException

from ..services.data_loader import load_incident_history
from ..services.investigation import investigate_incident

router = APIRouter()


@router.get("")
def list_incidents() -> dict:
    """Return synthetic incident history records."""
    items = load_incident_history()
    return {"count": len(items), "incidents": items}


@router.get("/{incident_id}/investigation")
def get_investigation(incident_id: str) -> dict:
    """Return placeholder investigation response (TODO: integrate Gemini AI)."""
    items = load_incident_history()
    if not any(item.get("id") == incident_id for item in items):
        raise HTTPException(status_code=404, detail=f"Incident {incident_id} not found")
    return investigate_incident(incident_id)
