"""Metrics router (reads synthetic CSV datasets)."""

from fastapi import APIRouter, HTTPException

from ..services.data_loader import load_service_metrics

router = APIRouter()


@router.get("")
def get_metrics(service: str | None = None) -> dict:
    """Return prerecorded synthetic service metrics."""
    try:
        rows = load_service_metrics(service=service)
    except FileNotFoundError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc
    return {"count": len(rows), "metrics": rows}
