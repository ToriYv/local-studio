"""Тесты для OllamaService."""

import pytest
import asyncio
from src.services.ollama_service import OllamaService

@pytest.mark.asyncio
async def test_generate_code():
    service = OllamaService()
    result = await service.generate(
        "Создай простую функцию приветствия",
        task_type="code_generation"
    )
    assert result is not None
    await service.close()