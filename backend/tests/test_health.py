from collections.abc import Generator

from fastapi.testclient import TestClient
from sqlalchemy.exc import OperationalError

from app.db.session import get_db
from app.main import app


class _HealthySession:
    def execute(self, _statement: object) -> int:
        return 1


class _FailingSession:
    def execute(self, _statement: object) -> None:
        raise OperationalError("SELECT 1", {}, Exception("database connection failed"))


def _override_healthy_db() -> Generator[_HealthySession, None, None]:
    yield _HealthySession()


def _override_failing_db() -> Generator[_FailingSession, None, None]:
    yield _FailingSession()


def test_health_ok() -> None:
    app.dependency_overrides[get_db] = _override_healthy_db
    try:
        client = TestClient(app)
        response = client.get("/api/v1/health")
    finally:
        app.dependency_overrides.clear()

    assert response.status_code == 200
    assert response.json() == {"status": "ok", "database": "ok"}


def test_health_database_unavailable() -> None:
    app.dependency_overrides[get_db] = _override_failing_db
    try:
        client = TestClient(app)
        response = client.get("/api/v1/health")
    finally:
        app.dependency_overrides.clear()

    assert response.status_code == 503
    assert response.json() == {"status": "degraded", "database": "unavailable"}
