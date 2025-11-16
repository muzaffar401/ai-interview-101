"""
API v1 router
"""
from fastapi import APIRouter
from backend.app.api.v1.endpoints import interview

api_router = APIRouter()

# Include interview endpoints
api_router.include_router(
    interview.router,
    prefix="/interview",
    tags=["interview"]
)

