from pydantic import BaseModel
from typing import Any, List

class HealthResponse(BaseModel):
    status: str
    service: str

class ConfigResponse(BaseModel):
    app_name: str
    frontend_origin: str
    data_dir: str

class MetricPoint(BaseModel):
    timestamp: str
    avg_latency: float
    error_rate: float
    cpu_usage: float
    memory_usage: float

class DashboardResponse(BaseModel):
    metrics: List[MetricPoint]
    logs_count: int
    commits_count: int