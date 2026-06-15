# Feature Tracker: Project Setup

## Objective

Create the initial xpdf project foundation with a REST API, frontend shell, development scripts, quality tooling, and verification workflows.

## Scope

- Backend app scaffold.
- Frontend app scaffold.
- Shared documentation and task workflow.
- Formatting, linting, tests, and coverage setup.
- Initial Playwright setup for frontend smoke tests.
- Project-level verification command.

## Out of Scope

- Full PDF utility implementation.
- Authentication.
- Deployment infrastructure.
- Background job queue.

## Tasks

- [x] `01_repository_structure.md` - Create the initial API, web, docs, and task structure.
- [x] `02_backend_scaffold.md` - Add FastAPI backend foundation.
- [x] `03_frontend_scaffold.md` - Add React/Vite frontend foundation.
- [x] `04_quality_tooling.md` - Add formatting, linting, type checking, tests, and coverage tooling.
- [x] `05_playwright_setup.md` - Add Playwright smoke test setup.
- [x] `06_review_and_commit.md` - Review, verify, and commit completed setup.

## Verification Matrix

- [x] Backend formatting configured and passing.
- [x] Backend linting configured and passing.
- [x] Backend tests configured and passing.
- [x] Backend coverage command configured.
- [x] Frontend formatting configured and passing.
- [x] Frontend linting configured and passing.
- [x] Frontend typecheck configured and passing.
- [x] Frontend tests configured and passing.
- [x] Playwright smoke test configured and passing.
- [x] Root-level quality command documented.

## Review Status

- Review file: `REVIEW.md`
- Status: Completed; verification passed

## Commit Status

- Status: Committed locally; push blocked by GitHub authorization. GitHub rejected `git push -u origin main` with `Permission to phadzizi/xpdf.git denied to piyazhe-tessl`.
- Commit hash: `f304747`

## Notes

This tracker should be updated as each project setup task is completed.

`01_repository_structure.md` completed with `api/`, `web/`, `docs/`, and `tasks/project_setup/` in place.

Implemented project foundation files:

- FastAPI app, health endpoint, backend test, backend Dockerfile, and backend README.
- React/Vite dashboard shell with React Router, API client placeholder, Vitest tests, Playwright smoke test, frontend Dockerfile, and frontend README.
- Root `Makefile`, `.gitignore`, `README.md`, and `docker-compose.yml` for local API plus web development.

Verification run on 2026-06-15:

- `curl -i --max-time 5 http://localhost:8000/health` returned `200 OK` with `{"status":"ok"}`.
- `curl -I --max-time 5 http://localhost:5173/` returned `200 OK`.
- `docker compose exec -T api ruff format --check .` passed.
- `docker compose exec -T api ruff check .` passed.
- `docker compose exec -T api pytest --cov=app --cov-report=term-missing` passed with 1 test and 100% backend scaffold coverage.
- `docker compose exec -T web npm run format:check` passed.
- `docker compose exec -T web npm run lint` passed.
- `docker compose exec -T web npm run typecheck` passed.
- `docker compose exec -T web npm run test` passed with 3 tests.
- `docker compose exec -T web npm run test:coverage` passed with 81.69% frontend source coverage.
- `docker compose exec -T web npm run test:e2e` passed with 2 Chromium dashboard smoke tests.
- `docker compose config` passed.
- `docker compose build web` passed, including the Playwright Chromium browser install layer.
- `git commit -m "project_setup: scaffold api and web foundations"` created local commit `f304747`.
- `git push -u origin main` was rejected by GitHub with `Permission to phadzizi/xpdf.git denied to piyazhe-tessl`.
