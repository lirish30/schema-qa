from fastapi import APIRouter
from app.api.v1.endpoints import analyses, monitors

api_router = APIRouter()
api_router.include_router(analyses.router, prefix="/analyses", tags=["analyses"])
api_router.include_router(monitors.router, prefix="/monitors", tags=["monitors"])
