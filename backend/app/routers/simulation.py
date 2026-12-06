"""Simulation router (scaffolded placeholder endpoints)."""

from fastapi import APIRouter

from ..services.simulation import get_simulation_status, trigger_simulation

router = APIRouter()


@router.get("/status")
def simulation_status() -> dict:
    """Return current simulation state."""
    return get_simulation_status()


@router.post("/start")
def start_simulation() -> dict:
    """Placeholder endpoint for starting an incident simulation."""
    return trigger_simulation()
