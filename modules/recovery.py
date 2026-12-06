"""Simulated incident recovery actions for BlackBox."""

RECOVERY_OPTIONS = {
    "rollback_commit": {
        "label": "Rollback Suspect Commit (c3d9f12)",
        "description": "Reverts the latest deployment to the previous stable release.",
    },
    "restart_service": {
        "label": "Restart checkout-service",
        "description": "Gracefully restarts checkout-service workers to free memory and connections.",
    },
    "clear_cache": {
        "label": "Flush Cache & Reset DB Pool",
        "description": "Clears in-memory cache and resets exhausted database connections.",
    },
}


def get_recovery_options() -> dict:
    """Return available simulated recovery actions."""
    return RECOVERY_OPTIONS


def execute_recovery(action_key: str) -> dict:
    """Simulate executing a chosen recovery action and report post-recovery health."""
    if action_key == "rollback_commit":
        steps = [
            "Checking deployment history for checkout-service...",
            "Reverting commit c3d9f12 -> restoring previous stable build b7e4a09...",
            "Deploying stable build across service instances...",
            "Verifying health checks on /api/v1/checkout (HTTP 200 OK).",
        ]
        post_metrics = {
            "cpu_usage": "34.2%",
            "memory_usage": "48.1%",
            "latency_ms": "128 ms",
            "error_rate": "0.01%",
        }
    elif action_key == "restart_service":
        steps = [
            "Draining active requests from checkout-service...",
            "Stopping unhealthy worker processes...",
            "Starting fresh checkout-service instances...",
            "Health check passed. Note: root cause code may still trigger again unless rolled back.",
        ]
        post_metrics = {
            "cpu_usage": "41.5%",
            "memory_usage": "55.0%",
            "latency_ms": "175 ms",
            "error_rate": "0.03%",
        }
    elif action_key == "clear_cache":
        steps = [
            "Flushing unbounded in-memory cache entries...",
            "Resetting checkout-service database connection pool...",
            "Confirming DB connection wait time < 15 ms.",
        ]
        post_metrics = {
            "cpu_usage": "44.0%",
            "memory_usage": "58.4%",
            "latency_ms": "190 ms",
            "error_rate": "0.04%",
        }
    else:
        return {
            "success": False,
            "action": action_key,
            "steps": [f"Unknown recovery action: {action_key}"],
            "post_metrics": {},
        }

    return {
        "success": True,
        "action": RECOVERY_OPTIONS[action_key]["label"],
        "steps": steps,
        "post_metrics": post_metrics,
    }
