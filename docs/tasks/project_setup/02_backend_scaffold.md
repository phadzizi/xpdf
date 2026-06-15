# Task: Backend Scaffold

## Objective

Add the initial FastAPI backend application structure.

## Scope

- Included:
  - FastAPI app entry point.
  - Health endpoint.
  - Basic test setup.
  - Backend dependency and script definitions.
- Excluded:
  - PDF utility endpoints.
  - Background jobs.
  - Authentication.

## Likely Files

- `api/app/`
- `api/tests/`
- `api/pyproject.toml`
- `api/README.md`

## Acceptance Criteria

- [x] FastAPI app can start locally.
- [x] `GET /health` returns a successful response.
- [x] Backend tests can run.
- [x] Backend formatter and linter commands are documented.

## Verification

- [x] Run backend formatting check.
- [x] Run backend linting.
- [x] Run backend tests.
- [x] Manually confirm `/health` works or verify through an endpoint test.

## Notes

Prefer a small app structure that can grow into routers, services, schemas, and tests.

## Completion

- Status: Complete
- Completed by: Codex
- Completed at: 2026-06-15
- Verification evidence: `curl -i --max-time 5 http://localhost:8000/health` returned `200 OK` with `{"status":"ok"}`. `docker compose exec -T api ruff format --check .`, `docker compose exec -T api ruff check .`, and `docker compose exec -T api pytest --cov=app --cov-report=term-missing` passed with 1 test and 100% backend scaffold coverage.
