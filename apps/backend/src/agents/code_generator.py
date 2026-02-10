"""
Агент генератора кода.
Создаёт функциональный код компонентов на основе анализа требований.
"""

from .base import BaseAgent
from .schemas import AgentState
from .prompts import CODE_GENERATOR_SYSTEM_PROMPT
from ..services.ollama_service import TaskType

class CodeGeneratorAgent(BaseAgent):
    """Агент для генерации кода компонентов."""

    def __init__(self, ollama_service):
        super().__init__(
            ollama_service=ollama_service,
            name="code_generator",
            task_type=TaskType.CODE_GENERATION,
            system_prompt=CODE_GENERATOR_SYSTEM_PROMPT
        )

    async def process(self, state: AgentState) -> AgentState:
        """Процесс генерации кода."""
        try:
            design_context = state.component_design or state.requirements_analysis
            prompt = f"Сгенерируй код на основе: {design_context}"
            code = await self._generate_response(prompt)

            state.generated_code = code
            state.code_language = "tsx"
            state.code_generated = True
            state.iteration_count += 1

        except Exception as e:
            state.errors.append(f"Ошибка генератора: {e}")
            state.code_generated = True

        return state

def create_code_generator(ollama_service):
    return CodeGeneratorAgent(ollama_service)