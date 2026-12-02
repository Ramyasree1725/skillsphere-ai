from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_ai_ml_engineer_baseline():
    res = client.post(
        "/career/analyze",
        json={"current_skills": ["Python", "FastAPI"], "target_role": "AI / ML Engineer"},
    )
    assert res.status_code == 200
    data = res.json()
    assert "Python" in data["matched_skills"]
    assert "PyTorch" in data["skill_gaps"]


def test_java_fullstack_baseline():
    res = client.post(
        "/career/analyze",
        json={"current_skills": ["Java", "SQL"], "target_role": "Java Full Stack Developer"},
    )
    assert res.status_code == 200
    assert "Spring Boot" in res.json()["skill_gaps"]
