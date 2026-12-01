import re
from fastapi import APIRouter
from pydantic import BaseModel
from app.llm_client import generate_with_gemini

router = APIRouter(prefix="/code-review", tags=["AI Code Review"])


class CodeReviewRequest(BaseModel):
    language: str
    code: str


@router.post("/evaluate")
async def evaluate_code(payload: CodeReviewRequest):
    """Static analysis + optional Gemini explanation (never executes user code)."""
    lines = payload.code.splitlines()
    suggestions: list[str] = []

    if re.search(r"(for|while)\s*.*[\r\n]+[\s\S]*?(for|while)\s*", payload.code):
        suggestions.append(
            "Potential O(n^2) nested loop detected; consider using a hash map or set where applicable."
        )
    if re.search(r"(eval\(|exec\(|innerHTML)", payload.code):
        suggestions.append(
            "Security risk: avoid eval(), exec(), or raw innerHTML assignment to prevent injection/XSS."
        )
    if "TODO" in payload.code or "FIXME" in payload.code:
        suggestions.append("Resolve remaining TODO/FIXME comments before submitting.")
    if len(lines) > 50:
        suggestions.append("Split long logic into smaller single-purpose functions.")
    if not suggestions:
        suggestions.append(
            "Code structure looks clean. Add unit tests covering empty and boundary inputs."
        )

    ai_explanation = await generate_with_gemini(
        f"Review this {payload.language} code in clear, beginner-friendly language. "
        f"Mention time complexity, readability, and 2 actionable improvements:\n\n{payload.code}"
    )

    return {
        "language": payload.language,
        "line_count": len(lines),
        "suggestions": suggestions,
        "ai_explanation": ai_explanation,
        "summary": "Review generated safely via static analysis without executing arbitrary code.",
        "engine": "gemini" if ai_explanation else "rule_based",
    }
