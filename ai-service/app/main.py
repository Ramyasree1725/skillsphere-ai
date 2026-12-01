from fastapi import FastAPI
from app.career.router import router as career_router
from app.code_review.router import router as code_review_router
from app.interview.router import router as interview_router
from app.recommendations.router import router as recommendations_router
from app.resume.router import router as assistant_router

app = FastAPI(
    title="SkillSphere AI Microservice",
    version="0.2.0",
    description="AI engines for Career Guidance, Recommendations, Code Review, Interview Feedback, Resume Bullets, and Mentor Chat.",
)

app.include_router(career_router)
app.include_router(recommendations_router)
app.include_router(code_review_router)
app.include_router(interview_router)
app.include_router(assistant_router)


@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "service": "skillsphere-ai-service",
        "engines": [
            "career",
            "recommendations",
            "code_review",
            "interview",
            "assistant",
        ],
    }
