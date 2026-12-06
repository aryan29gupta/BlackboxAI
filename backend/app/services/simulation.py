"""Simulation service (scaffolded placeholder)."""


def get_simulation_status() -> dict:
    """Return placeholder simulation status."""
    # TODO: Connect simulation state to live telemetry stream.
    return {"simulation_active": False, "status": "scaffold_only"}


def trigger_simulation() -> dict:
    """Placeholder for backend-driven incident simulation."""
    # TODO: Implement backend replay of synthetic anomaly records.
    return {
        "accepted": False,
        "status": "not_implemented",
        "message": "TODO: Backend incident simulation is not yet implemented.",
    }
