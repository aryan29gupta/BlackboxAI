from fastapi import APIRouter
from app.models.schemas import DashboardResponse
from app.services.data_loader import load_metrics, load_logs, load_commits

router = APIRouter()

@router.get("/dashboard", response_model=DashboardResponse)
def dashboard():
    df = load_metrics()
    metrics = []
    for _, r in df.iterrows():
        metrics.append({
            "timestamp": r["timestamp"].isoformat(),
            "avg_latency": float(r["avg_latency"]),
            "error_rate": float(r["error_rate"]),
            "cpu_usage": float(r["cpu_usage"]),
            "memory_usage": float(r["memory_usage"]),
        })
    return DashboardResponse(metrics=metrics, logs_count=len(load_logs()), commits_count=len(load_commits()))