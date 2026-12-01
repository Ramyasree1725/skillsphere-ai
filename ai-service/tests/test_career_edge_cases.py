from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_career_full_readiness():
    res = client.post(
        "/career/analyze",
        json={
            "current_skills": [
                "HTML", "CSS", "JavaScript", "TypeScript",
                "React", "Node.js", "Express", "MongoDB", "Docker",
            ],
            "target_role": "MERN Stack Developer",
        },
    )
    assert res.status_code == 200
    assert res.json()["readiness_percent"] == 100
    assert res.json()["skill_gaps"] == []


def test_career_unknown_role_fallback():
    res = client.post(
        "/career/analyze",
        json={"current_skills": ["Git"], "target_role": "Cloud Security Architect"},
    )
    assert res.status_code == 200
    assert "Git" in res.json()["matched_skills"]
