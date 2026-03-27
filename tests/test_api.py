import pytest

def test_health_check(client):
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"

def test_create_analysis_requires_auth(client):
    response = client.post("/v1/analyses/", json={"url": "https://example.com"})
    assert response.status_code == 403
