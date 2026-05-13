from unittest.mock import patch
from fastapi.testclient import TestClient


def _make_client():
    with patch("app.core.config.Settings.model_post_init", lambda self, _: None):
        with patch.dict("os.environ", {"GEMINI_API_KEY": "test-key"}):
            from app.main import app
            return TestClient(app)


def test_root():
    client = _make_client()
    r = client.get("/")
    assert r.status_code == 200
    assert r.json()["status"] == "ok"


def test_health():
    client = _make_client()
    r = client.get("/health")
    assert r.status_code == 200
    assert r.json()["status"] == "healthy"
