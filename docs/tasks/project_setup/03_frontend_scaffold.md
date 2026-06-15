# Task: Frontend Scaffold

## Objective

Add the initial React/Vite frontend application structure.

## Scope

- Included:
  - React app shell.
  - Routing foundation.
  - Dashboard placeholder.
  - API client placeholder.
  - Frontend dependency and script definitions.
- Excluded:
  - Complete PDF tool UI.
  - Visual PDF preview.
  - Production deployment setup.

## Likely Files

- `web/src/`
- `web/package.json`
- `web/vite.config.ts`
- `web/README.md`

## Acceptance Criteria

- [x] Frontend dev server can start.
- [x] Dashboard route renders.
- [x] TypeScript is configured.
- [x] Frontend formatter, linter, and test commands are documented.

## Verification

- [x] Run frontend formatting check.
- [x] Run frontend linting.
- [x] Run frontend typecheck.
- [x] Run frontend tests once configured.

## Notes

The first screen should be the usable tool dashboard shell, not a marketing page.

## Completion

- Status: Complete
- Completed by: Codex
- Completed at: 2026-06-15
- Verification evidence: `curl -I --max-time 5 http://localhost:5173/` returned `200 OK`. `docker compose exec -T web npm run format:check`, `docker compose exec -T web npm run lint`, `docker compose exec -T web npm run typecheck`, and `docker compose exec -T web npm run test` passed with 3 frontend tests.
