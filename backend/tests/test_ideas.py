from fastapi.testclient import TestClient
from app.main import app


client = TestClient(app)


def test_list_ideas():
    resp = client.get("/ideas/")
    assert resp.status_code == 200
    data = resp.json()
    assert isinstance(data, list)
    assert len(data) >= 2


def test_create_idea():
    resp = client.post("/ideas/", json={"title": "New Idea"})
    assert resp.status_code == 201
    body = resp.json()
    assert body["title"] == "New Idea"
    assert body["score"] == 0
