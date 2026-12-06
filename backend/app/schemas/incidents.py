"""Pydantic schemas for incidents and investigations."""

from pydantic import BaseModel


class IncidentSummary(BaseModel):
    id: str
    title: str
    service: str
    severity: str
    timestamp: str
    status: str
    related_commit: str | None = None
    summary: str
