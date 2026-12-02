import asyncio
from app.llm_client import generate_with_gemini


def test_gemini_returns_none_without_key(monkeypatch):
    monkeypatch.delenv("GEMINI_API_KEY", raising=False)
    result = asyncio.run(generate_with_gemini("Hello"))
    assert result is None
