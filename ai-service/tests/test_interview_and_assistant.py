from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_interview_feedback():
    res = client.post(
        "/interview/feedback",
        json={
            "question": "Explain JWT auth",
            "answer": "I implemented JWT access tokens with bcrypt hashing and RBAC middleware.",
        },
    )
    assert res.status_code == 200
    assert res.json()["score"] >= 6


def test_resume_enhance_and_chat():
    resume_res = client.post(
        "/assistant/resume-enhance",
        json={"title": "SkillSphere AI", "raw_description": "Built a MERN learning app"},
    )
    assert resume_res.status_code == 200
    assert len(resume_res.json()["bullets"]) >= 2

    chat_res = client.post("/assistant/chat", json={"message": "Suggest MERN projects"})
    assert chat_res.status_code == 200
    assert "MERN" in chat_res.json()["reply"]
