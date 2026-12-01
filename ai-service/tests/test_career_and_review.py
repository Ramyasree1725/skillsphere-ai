from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_career_analyze():
    res = client.post(
        "/career/analyze",
        json={
            "current_skills": ["HTML", "CSS", "JavaScript", "React"],
            "interests": ["Web"],
            "target_role": "MERN Stack Developer",
        },
    )
    assert res.status_code == 200
    body = res.json()
    assert body["readiness_percent"] > 0
    assert "TypeScript" in body["skill_gaps"]


def test_code_review_detects_nested_loop():
    res = client.post(
        "/code-review/evaluate",
        json={
            "language": "JavaScript",
            "code": "for (let i=0;i<n;i++) {\n for (let j=0;j<n;j++) {}\n}",
        },
    )
    assert res.status_code == 200
    assert any("O(n^2)" in s for s in res.json()["suggestions"])
