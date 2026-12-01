from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/recommendations", tags=["AI Recommendations"])


class RecommendationRequest(BaseModel):
    completed_topics: list[str]
    goal_track: str = "MERN Stack"


TRACK_MODULES: dict[str, list[str]] = {
    "MERN Stack": [
        "TypeScript Fundamentals",
        "Express REST API & Zod Validation",
        "MongoDB Schema Design & Indexing",
        "Dockerized Full-Stack Deployment",
    ],
    "AI / ML": [
        "Python Data Processing with Pandas",
        "FastAPI Microservices & Pydantic",
        "LLM Prompting & Evaluation Pipelines",
    ],
    "Java Full Stack": [
        "Spring Boot REST Controllers",
        "JPA & Relational Modeling",
        "React + TypeScript Integration",
    ],
}


@router.post("/learning-path")
def recommend_learning_path(payload: RecommendationRequest):
    """Return personalized next modules based on completed topics and target track."""
    candidates = TRACK_MODULES.get(payload.goal_track, TRACK_MODULES["MERN Stack"])
    completed_lower = {t.strip().lower() for t in payload.completed_topics}
    next_modules = [m for m in candidates if m.lower() not in completed_lower]

    return {
        "goal_track": payload.goal_track,
        "completed_count": len(payload.completed_topics),
        "recommended_modules": next_modules or ["Capstone Project & Mock Interviews"],
    }
