"""Pydantic schemas for telemetry metrics."""

from pydantic import BaseModel


class ServiceMetric(BaseModel):
    timestamp: str
    service: str
    latency_ms: float
    error_rate: float
    cpu_usage: float
    memory_usage: float
    request_count: int
