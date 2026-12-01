import re
from fastapi import APIRouter
from pydantic import BaseModel
from app.llm_client import generate_with_gemini

router = APIRouter(prefix="/interview", tags=["AI Interview & Resume"])


class InterviewFeedbackRequest(BaseModel):
    question: str
    answer: str


@router.post("/feedback")
async def interview_feedback(payload: InterviewFeedbackRequest):
    """Evaluate mock interview answer using heuristics + optional Gemini feedback."""
    words = len(payload.answer.split())
    has_tech = bool(
        re.search(
            r"(jwt|bcrypt|database|mongodb|api|index|cache|redis|scale|middleware|token)",
            payload.answer,
            re.IGNORECASE,
        )
    )
    has_impact = bool(
        re.search(
            r"(improved|reduced|implemented|built|designed|faster|secure|result)",
            payload.answer,
            re.IGNORECASE,
        )
    )

    score = min(10, 4 + (2 if words >= 20 else 0) + (2 if has_tech else 0) + (2 if has_impact else 0))

    ai_feedback = await generate_with_gemini(
        f"Score this interview answer from 1 to 10 and provide STAR-method feedback.\n"
        f"Question: {payload.question}\nAnswer: {payload.answer}"
    )

    clarity = "well-structured" if words >= 25 else "brief — expand with a concrete project example"
    return {
        "question": payload.question,
        "word_count": words,
        "score": score,
        "feedback": (
            ai_feedback
            if ai_feedback
            else f"Your response is {clarity}. Use the STAR method (Situation, Task, Action, Result) and highlight trade-offs."
        ),
        "engine": "gemini" if ai_feedback else "rule_based",
    }
