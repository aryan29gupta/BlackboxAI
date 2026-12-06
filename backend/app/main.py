"""FastAPI application entrypoint for BlackBox."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import APP_NAME, APP_VERSION
from .routers import health, incidents, metrics, simulation

app = FastAPI(title=APP_NAME, version=APP_VERSION)

# Allow local Vite frontend origin during future integration.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(metrics.router, prefix="/api/metrics", tags=["metrics"])
app.include_router(incidents.router, prefix="/api/incidents", tags=["incidents"])
app.include_router(simulation.router, prefix="/api/simulation", tags=["simulation"])
