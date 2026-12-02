from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_detects_eval_and_todo():
    res = client.post(
        "/code-review/evaluate",
        json={"language": "JavaScript", "code": "// TODO: sanitize\neval(userInput);"},
    )
    assert res.status_code == 200
    suggestions = " ".join(res.json()["suggestions"])
    assert "Security risk" in suggestions
    assert "TODO" in suggestions
