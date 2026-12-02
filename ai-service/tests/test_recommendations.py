from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_recommendations_filters_completed_topics():
    res = client.post(
        "/recommendations/learning-path",
        json={
            "completed_topics": ["TypeScript Fundamentals"],
            "goal_track": "MERN Stack",
        },
    )
    assert res.status_code == 200
    modules = res.json()["recommended_modules"]
    assert "TypeScript Fundamentals" not in modules
    assert "Express REST API & Zod Validation" in modules
