# Review: Project Setup

## Review Scope

- Files reviewed: `api/app/main.py`, `api/tests/test_health.py`, `api/pyproject.toml`, `api/Dockerfile`, `web/src/`, `web/package.json`, `web/vite.config.ts`, `web/vitest.config.ts`, `web/playwright.config.ts`, `web/Dockerfile`, `Makefile`, `docker-compose.yml`, `README.md`.
- Behavior reviewed: API health endpoint contract, dashboard route structure, local development commands, quality command wiring, Docker Compose syntax, and smoke test coverage.

## Findings

- [x] Commit blocked: `.git` is an empty directory in this workspace, and `git status --short` fails with `fatal: not a git repository`.
- [x] `docker compose build web` reports 6 npm audit findings during `npm install`. This is not blocking project setup, but dependency audit remediation should be handled as a follow-up because fixes may require package upgrades.

## Test Quality

- Are tests meaningful? Yes for the scaffold scope. Backend asserts the public health response; frontend asserts user-visible dashboard links and API client success/error behavior.
- Do tests assert behavior rather than implementation details? Yes.
- Are important failure cases covered? Not yet applicable for PDF workflows; future feature tasks must add validation and upload failure cases.
- Is coverage acceptable? Yes for the scaffold scope: backend scaffold coverage is 100%; frontend source coverage is 81.69%.

## E2E Coverage

- Playwright flows reviewed: dashboard renders on desktop Chromium and mobile Chromium.
- Missing flows: PDF upload, validation, processing, and download flows are out of scope for project setup and should be added with feature implementations.

## Quality Gate

- Formatting: Backend `docker compose exec -T api ruff format --check .` and frontend `docker compose exec -T web npm run format:check` passed.
- Linting: Backend `docker compose exec -T api ruff check .` and frontend `docker compose exec -T web npm run lint` passed.
- Type checking: Frontend `docker compose exec -T web npm run typecheck` passed.
- Unit tests: Backend `docker compose exec -T api pytest --cov=app --cov-report=term-missing` and frontend `docker compose exec -T web npm run test` passed.
- Integration tests: Not applicable for project setup beyond health endpoint test.
- Coverage: Backend coverage is 100%; frontend source coverage is 81.69%.
- Playwright: `docker compose exec -T web npm run test:e2e` passed desktop and mobile Chromium smoke tests.

## Resolution

- Findings resolved: Scaffold issues found during implementation were corrected, including React Router foundation, API docs URL handling, ignored generated caches, Docker Compose syntax validation, Vitest E2E exclusion, API client coverage, and Playwright browser availability in the web image.
- Risks accepted: Commit must be rerun in an environment with a valid Git repository. Npm audit remediation is deferred to a follow-up dependency hardening task.

## Reviewer Signoff

- Reviewer: Codex
- Date: 2026-06-15
- Status: Reviewed; verification passed, commit blocked by Git repository availability.
