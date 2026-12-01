from fastapi import APIRouter
from pydantic import BaseModel
from app.llm_client import generate_with_gemini

router = APIRouter(prefix="/career", tags=["AI Career Guide"])


class CareerGuideRequest(BaseModel):
    current_skills: list[str]
    interests: list[str] = []
    target_role: str


ROLE_BASELINES: dict[str, list[str]] = {
    "mern stack developer": [
        "HTML",
        "CSS",
        "JavaScript",
        "TypeScript",
        "React",
        "Node.js",
        "Express",
        "MongoDB",
        "Docker",
    ],
    "ai / ml engineer": [
        "Python",
        "NumPy",
        "Pandas",
        "Scikit-Learn",
        "FastAPI",
        "PyTorch",
        "SQL",
        "Docker",
    ],
    "data scientist": [
        "Python",
        "SQL",
        "Statistics",
        "Pandas",
        "Data Visualization",
        "Machine Learning",
        "Git",
    ],
    "java full stack developer": [
        "Java",
        "Spring Boot",
        "SQL",
        "REST APIs",
        "React",
        "TypeScript",
        "Docker",
    ],
}


@router.post("/analyze")
async def analyze_career(payload: CareerGuideRequest):
    """Career guidance and skill gap analysis with optional Gemini enrichment."""
    expected = ROLE_BASELINES.get(
        payload.target_role.lower(),
        ["Git", "TypeScript", "REST APIs", "Testing", "Problem Solving"],
    )
    current_lower = {s.strip().lower() for s in payload.current_skills if s.strip()}
    matched = [skill for skill in expected if skill.lower() in current_lower]
    missing = [skill for skill in expected if skill.lower() not in current_lower]
    readiness = round((len(matched) / max(len(expected), 1)) * 100)

    ai_roadmap = await generate_with_gemini(
        f"You are SkillSphere AI Career Guide. Target role: {payload.target_role}. "
        f"Matched skills: {matched}. Missing skills: {missing}. "
        "Provide a concise 4-week study roadmap."
    )

    return {
        "target_role": payload.target_role,
        "readiness_percent": readiness,
        "matched_skills": matched,
        "skill_gaps": missing,
        "recommended_next_step": (
            f"Focus on {missing[0]} next to close your primary gap."
            if missing
            else "All baseline skills covered; build a capstone project and run mock interviews."
        ),
        "ai_roadmap": ai_roadmap,
        "engine": "gemini" if ai_roadmap else "rule_based",
    }
