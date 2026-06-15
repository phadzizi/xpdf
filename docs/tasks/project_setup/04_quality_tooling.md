# Task: Quality Tooling

## Objective

Configure formatting, linting, type checking, tests, and coverage for the backend and frontend.

## Scope

- Included:
  - Backend formatting and linting.
  - Backend tests and coverage.
  - Frontend formatting and linting.
  - Frontend typecheck.
  - Frontend unit/component tests and coverage.
  - Root-level verification command or documented command sequence.
- Excluded:
  - CI provider configuration unless requested.

## Likely Files

- `api/pyproject.toml`
- `api/tests/`
- `web/package.json`
- `web/vitest.config.ts`
- `Makefile`
- `docs/QUALITY.md`

## Acceptance Criteria

- [x] Backend format command exists.
- [x] Backend lint command exists.
- [x] Backend test command exists.
- [x] Backend coverage command exists.
- [x] Frontend format command exists.
- [x] Frontend lint command exists.
- [x] Frontend typecheck command exists.
- [x] Frontend test and coverage commands exist.
- [x] A full local quality gate is documented.

## Verification

- [x] Run backend quality commands.
- [x] Run frontend quality commands.
- [x] Confirm coverage reports include meaningful files.

## Notes

Coverage should not become a vanity metric. Tests should assert behavior and failure modes.

## Completion

- Status: Complete
- Completed by: Codex
- Completed at: 2026-06-15
- Verification evidence: Backend format, lint, and coverage passed in the API container. Frontend format, lint, typecheck, unit tests, and coverage passed in the web container. Backend scaffold coverage is 100%; frontend source coverage is 81.69%. `docker compose config` passed.
