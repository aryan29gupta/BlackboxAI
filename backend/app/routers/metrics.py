from fastapi import APIRouter
from app.models.schemas import MetricPoint
from app.services.data_loader import load_metrics

router = APIRouter()

@router.get("/metrics", response_model=list[MetricPoint])
def metrics():
    df = load_metrics()
    out = []
    for _, r in df.iterrows():
        out.append(MetricPoint(
            timestamp=r["timestamp"].isoformat(),
            avg_latency=float(r["avg_latency"]),
            error_rate=float(r["error_rate"]),
            cpu_usage=float(r["cpu_usage"]),
            memory_usage=float(r["memory_usage"]),
        ))
    return out