from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_ai_ml_track_recommendations():
    res = client.post(
        "/recommendations/learning-path",
        json={"completed_topics": [], "goal_track": "AI / ML"},
    )
    assert res.status_code == 200
    assert "FastAPI Microservices & Pydantic" in res.json()["recommended_modules"]


def test_completed_all_falls_back_to_capstone():
    res = client.post(
        "/recommendations/learning-path",
        json={
            "completed_topics": [
                "Spring Boot REST Controllers",
                "JPA & Relational Modeling",
                "React + TypeScript Integration",
            ],
            "goal_track": "Java Full Stack",
        },
    )
    assert res.status_code == 200
    assert "Capstone Project" in res.json()["recommended_modules"][0]
