from fastapi import APIRouter
from app.api.v1.endpoints import (
    imaging,
    patients,
    triage,
    agents,
    analytics,
    knowledge_graph
)

api_router = APIRouter()

api_router.include_router(imaging.router, prefix="/imaging", tags=["Medical Imaging"])
api_router.include_router(patients.router, prefix="/patients", tags=["Patient Intelligence"])
api_router.include_router(triage.router, prefix="/triage", tags=["Emergency Triage"])
api_router.include_router(agents.router, prefix="/agents", tags=["Autonomous Agents"])
api_router.include_router(analytics.router, prefix="/analytics", tags=["Healthcare Analytics"])
api_router.include_router(knowledge_graph.router, prefix="/kg", tags=["Knowledge Graph"])
