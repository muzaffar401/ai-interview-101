"""
Application configuration
"""
import os
from typing import List
from pydantic_settings import BaseSettings
from dotenv import load_dotenv

load_dotenv()


class Settings(BaseSettings):
    # API Settings
    API_V1_STR: str = "/api/v1"
    PROJECT_NAME: str = "AI Interview System API"
    VERSION: str = "1.0.0"
    DESCRIPTION: str = "FastAPI backend for AI-powered voice interview system"
    
    # CORS
    BACKEND_CORS_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3000",
    ]
    
    # LLM Configuration
    LLM_MODEL: str = os.getenv("LLM_MODEL", "mistral/mistral-large-latest")
    MISTRAL_API_KEY: str | None = os.getenv("MISTRAL_API_KEY")
    OPENAI_API_KEY: str | None = os.getenv("OPENAI_API_KEY")
    
    # Speechmatics
    SPEECHMATICS_API_KEY: str | None = os.getenv("SPEECHMATICS_API_KEY")
    
    # File Storage
    UPLOAD_DIR: str = "backend/data/uploads"
    AUDIO_DIR: str = "backend/data/audio"
    DATABASE_FILE: str = "backend/data/interviews_db.json"
    
    # Interview Settings
    MAX_QUESTIONS: int = 5
    MAX_UPLOAD_SIZE_MB: int = 10
    
    class Config:
        case_sensitive = True


settings = Settings()

