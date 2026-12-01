from fastapi import APIRouter
from pydantic import BaseModel
from app.llm_client import generate_with_gemini

router = APIRouter(prefix="/assistant", tags=["AI Resume & Mentor Chat"])


class ResumeEnhanceRequest(BaseModel):
    title: str
    raw_description: str


class ChatRequest(BaseModel):
    message: str


@router.post("/resume-enhance")
async def enhance_resume_bullets(payload: ResumeEnhanceRequest):
    """Rewrite raw project notes into ATS-friendly resume bullet points."""
    ai_bullets = await generate_with_gemini(
        f"Rewrite this student project description into 3 concise ATS-friendly resume bullets "
        f"with strong action verbs.\nProject: {payload.title}\nDescription: {payload.raw_description}"
    )

    bullets = (
        [line.strip() for line in ai_bullets.splitlines() if line.strip()]
        if ai_bullets
        else [
            f"Architected and built {payload.title} using modern full-stack patterns and clean modular architecture.",
            "Implemented secure authentication, schema validation, and responsive Dark Neon user workflows.",
            "Improved developer maintainability through automated API checks and containerized deployment.",
        ]
    )

    return {
        "title": payload.title,
        "bullets": bullets,
        "engine": "gemini" if ai_bullets else "rule_based",
    }


@router.post("/chat")
async def mentor_chat(payload: ChatRequest):
    """AI Career & Study Assistant chat endpoint."""
    ai_reply = await generate_with_gemini(
        f"You are SkillSphere AI Mentor helping students with coding, projects, and careers. "
        f"Keep your answer practical and concise:\n{payload.message}"
    )

    if ai_reply:
        return {"reply": ai_reply, "engine": "gemini"}

    lower = payload.message.lower()
    if "project" in lower or "mern" in lower:
        reply = (
            "Recommended MERN + AI projects: (1) Smart Resume & Skill Gap Matcher, "
            "(2) AI Mock Interview Portal, (3) Real-Time Study Group & Code Review Hub."
        )
    elif "interview" in lower:
        reply = (
            "Practice 2 DSA problems daily, review REST + JWT + MongoDB indexing, "
            "and prepare 2 project stories using the STAR method."
        )
    else:
        reply = (
            "Start with the AI Career Guide to identify skill gaps, practice daily in the "
            "Coding Playground, and publish 2–3 GitHub projects to your Portfolio."
        )

    return {"reply": reply, "engine": "rule_based"}
