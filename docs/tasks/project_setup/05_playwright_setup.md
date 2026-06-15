# Task: Playwright Setup

## Objective

Add Playwright end-to-end test support for browser-level workflow verification.

## Scope

- Included:
  - Playwright configuration.
  - Smoke test for dashboard rendering.
  - Local command for E2E tests.
  - Notes for running against backend and frontend servers.
- Excluded:
  - Full PDF utility E2E flows.
  - Cross-browser CI matrix.

## Likely Files

- `web/playwright.config.ts`
- `web/e2e/`
- `web/package.json`

## Acceptance Criteria

- [x] Playwright is configured.
- [x] Dashboard smoke test exists.
- [x] E2E command is documented.
- [x] Test can run against local dev server.

## Verification

- [x] Run `npm run test:e2e` from `web/`.
- [x] Confirm Playwright reports a passing smoke test.

## Notes

Future feature tasks should add Playwright flows for upload, validation, processing, and download behavior.

## Completion

- Status: Complete
- Completed by: Codex
- Completed at: 2026-06-15
- Verification evidence: `docker compose exec -T web npm run test:e2e` passed 2 dashboard smoke tests across desktop Chromium and mobile Chromium. `docker compose build web` passed with the Playwright Chromium install baked into the web image.
