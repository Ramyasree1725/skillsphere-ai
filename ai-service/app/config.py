from pydantic_settings import BaseSettings


class AISettings(BaseSettings):
    ai_service_port: int = 8000
    llm_provider: str = "rule_based"
    gemini_api_key: str = ""

    class Config:
        env_file = ".env"
        extra = "ignore"


settings = AISettings()
