"""
Конфигурация приложения с использованием Pydantic Settings.
Позволяет загружать настройки из переменных окружения и .env файла.
"""

from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    # Ollama settings
    OLLAMA_BASE_URL: str = "http://localhost:11434"
    OLLAMA_MODEL_DEFAULT: str = "qwen2.5-coder:3b"  # Для кода
    OLLAMA_MODEL_RUSSIAN: str = "qwen2.5:3b"       # Для русского языка
    OLLAMA_MODEL_EMBEDDING: str = "nomic-embed-text"

    # Model parameters
    TEMPERATURE: float = 0.7
    MAX_TOKENS: int = 2000

    # Database
    DATABASE_URL: str = "postgresql://ai_user:ai_password@localhost:5432/ai_studio"

    # Server
    HOST: str = "0.0.0.0"
    PORT: int = 8000

    class Config:
        env_file = ".env"
        case_sensitive = True

settings = Settings()