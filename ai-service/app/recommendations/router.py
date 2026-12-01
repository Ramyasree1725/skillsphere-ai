from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/recommendations", tags=["AI Recommendations"])


class RecommendationRequest(BaseModel):
    completed_topics: list[str]
    goal_track: str = "MERN Stack"


@router.post("/learning-path")
def recommend_learning_path(payload: RecommendationRequest):
    """Return Phase 1 rule-based next modules for a student track."""
    return {
        "goal_track": payload.goal_track,
        "completed_count": len(payload.completed_topics),
        "recommended_modules": [
            "TypeScript Fundamentals",
            "Express REST API & Zod Validation",
            "MongoDB Schema Design",
        ],
    }
