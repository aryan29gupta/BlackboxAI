"""Health check router."""

from fastapi import APIRouter

from ..config import APP_VERSION

router = APIRouter(tags=["health"])


@router.get("/health")
def health_check() -> dict:
    """Return minimal service health status."""
    return {"status": "ok", "service": "blackbox-backend", "version": APP_VERSION}
