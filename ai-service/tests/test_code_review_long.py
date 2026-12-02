from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_long_snippet_modularity_hint():
    long_code = "\n".join(["x = 1" for _ in range(55)])
    res = client.post(
        "/code-review/evaluate",
        json={"language": "Python", "code": long_code},
    )
    assert res.status_code == 200
    assert res.json()["line_count"] == 55
    assert any("smaller single-purpose functions" in s for s in res.json()["suggestions"])
