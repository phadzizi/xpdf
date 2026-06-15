# xpdf Quality and Verification Plan

This document defines how xpdf should verify that implementation quality is good enough before changes are considered complete.

## Quality Goals

xpdf handles user files, generates downloadable outputs, and exposes both a REST API and frontend workflows. Quality checks should prove:

- Code is formatted consistently.
- Static analysis catches obvious defects early.
- PDF operations produce valid outputs.
- API errors are predictable and safe.
- Frontend workflows behave correctly in real browsers.
- Important behavior is covered by automated tests.
- Manual verification is used only where automation is not yet practical.

## Required Check Types

## 1. Code Formatting

Formatting should be automatic and enforced in CI.

### Backend

Recommended tools:

- `ruff format` for Python formatting.
- `ruff check` for linting.

Expected commands:

```sh
ruff format api
ruff check api
```

### Frontend

Recommended tools:

- `prettier` for formatting.
- `eslint` for linting.

Expected commands:

```sh
npm run format
npm run lint
```

The frontend should fail CI on formatting or lint errors.

## 2. Type Checking

Type checks should catch contract mistakes before runtime.

### Backend

Recommended:

- Use Python type hints in service and validation code.
- Add `mypy` or `pyright` once the backend structure stabilizes.

Expected command:

```sh
mypy api
```

### Frontend

TypeScript checking is required.

Expected command:

```sh
npm run typecheck
```

## 3. Backend Unit Tests

Backend unit tests should cover pure logic and risky edge cases.

High-priority areas:

- Page range parsing.
- File validation.
- Error mapping.
- Output filename generation.
- PDF utility option validation.

Examples:

- `1,3,5-8` parses correctly.
- `8-5` is rejected.
- page `0` is rejected.
- page ranges beyond page count are rejected.
- non-PDF uploads are rejected.
- encrypted PDFs return a clear error when unsupported.

Expected command:

```sh
pytest api/tests/unit
```

## 4. Backend Integration Tests

Integration tests should exercise FastAPI endpoints and real PDF processing.

High-priority endpoint tests:

- `GET /health`
- `POST /api/pdf/metadata`
- `POST /api/pdf/merge`
- `POST /api/pdf/split`
- `POST /api/pdf/extract-pages`
- `POST /api/pdf/rotate`

Each file-producing test should verify:

- HTTP status is correct.
- `Content-Type` is correct.
- `Content-Disposition` is present.
- Output can be opened as a PDF or ZIP.
- Output page count is correct.
- Invalid input returns structured JSON errors.

Expected command:

```sh
pytest api/tests/integration
```

## 5. Test Fixtures

The project should maintain small checked-in PDF fixtures.

Suggested fixtures:

- `one-page.pdf`
- `three-pages.pdf`
- `ten-pages.pdf`
- `encrypted.pdf`
- `malformed.pdf`
- `image-heavy.pdf`

Guidelines:

- Keep fixtures small.
- Use generated or license-safe files.
- Avoid real user documents.
- Document how fixtures were created.

## 6. Coverage

Coverage should be used as a signal, not a replacement for meaningful tests.

Recommended initial targets:

- Backend total coverage: 80% minimum.
- Backend utility modules: 90% minimum.
- Frontend component/API client coverage: 70% minimum once tests exist.

Areas that must have direct coverage:

- Page range parser.
- PDF service functions.
- API validation and error handling.
- API client success and error responses.
- Upload and result UI states.

Expected backend command:

```sh
pytest --cov=api --cov-report=term-missing
```

Expected frontend command:

```sh
npm run test:coverage
```

## 7. Frontend Component Tests

Use component tests for reusable UI behavior.

Recommended tool:

- Vitest with React Testing Library.

High-priority components:

- `FileDropzone`
- `SelectedFileList`
- `PageRangeInput`
- `ToolLayout`
- `ResultDownload`
- `ErrorMessage`

Test cases:

- accepted files appear in the file list.
- rejected file types show errors.
- files can be removed.
- files can be reordered where relevant.
- page range validation messages appear.
- loading, success, and error states render correctly.

Expected command:

```sh
npm run test
```

## 8. Playwright End-to-End Tests

Playwright should verify complete browser workflows against the running API.

Required first-release E2E flows:

- User opens dashboard and sees available tools.
- User uploads a PDF to metadata and sees page count.
- User uploads multiple PDFs to merge and downloads a merged PDF.
- User uploads a PDF to split and downloads a ZIP or PDF result.
- User enters an invalid page range and sees a validation error.
- User uploads an invalid file and sees a clear error.

Recommended command:

```sh
npm run test:e2e
```

Playwright tests should:

- Run against a local test server.
- Use deterministic test fixtures.
- Assert visible UI states.
- Assert downloads are created.
- Avoid depending on animation timing.
- Run at least one desktop and one mobile viewport.

Example browser matrix:

- Chromium desktop.
- Chromium mobile.
- Firefox desktop as a later CI addition.

## 9. API Contract Verification

The REST API should be verified against its OpenAPI contract.

Checks:

- OpenAPI schema is generated successfully.
- Documented endpoints match implemented endpoints.
- Error response shape is consistent.
- File response headers are consistent.

Optional later tools:

- Schemathesis for property-based API testing.
- OpenAPI client generation for frontend type safety.

## 10. PDF Output Verification

PDF tools need domain-specific validation, not only HTTP checks.

For generated PDFs, verify:

- The file opens with the chosen PDF library.
- Page count matches expectation.
- Page rotation matches expectation when relevant.
- Extracted pages contain expected text where fixtures allow.
- Metadata changes are intentional.

For ZIP outputs, verify:

- ZIP opens successfully.
- File count is correct.
- Each PDF inside opens successfully.
- Names are safe and predictable.

## 11. Security and Safety Checks

Security checks should be part of routine verification.

Required checks:

- Reject oversized files.
- Reject unsupported content types.
- Validate file signature where possible.
- Ensure temporary files are deleted.
- Ensure errors do not expose server paths.
- Ensure generated filenames are safe.
- Ensure API does not trust client-provided filenames for storage paths.

Later checks:

- Dependency vulnerability scan.
- Container image scan.
- Malware scanning for uploaded files if publicly deployed.

## 12. Accessibility Checks

The frontend should be usable with keyboard and assistive technologies.

Required:

- Form controls have labels.
- Buttons have clear accessible names.
- Upload controls work with keyboard.
- Error messages are associated with relevant inputs.
- Focus moves sensibly after errors and completed actions.

Recommended tools:

- Playwright accessibility assertions.
- `axe-core` checks in component or E2E tests.

## 13. Performance Checks

Initial performance checks should prevent obvious regressions.

Backend:

- Track operation duration.
- Test reasonable file sizes.
- Enforce timeouts.
- Avoid loading unnecessary duplicate file copies into memory.

Frontend:

- Upload UI remains responsive.
- Large file selection does not freeze the page.
- Tool pages load quickly.

Later:

- Add benchmark fixtures.
- Add memory profiling for large PDFs.

## 14. CI Quality Gate

Every pull request should run:

```sh
# Backend
ruff format --check api
ruff check api
pytest api/tests --cov=api --cov-report=term-missing

# Frontend
npm run format:check
npm run lint
npm run typecheck
npm run test
npm run test:e2e
```

The first CI version can skip E2E tests if setup time is high, but E2E must be required before calling the first release production-ready.

## 15. Definition of Done

A feature is done only when:

- Formatting passes.
- Linting passes.
- Type checking passes where configured.
- Relevant backend tests pass.
- Relevant frontend tests pass.
- Playwright covers the main user workflow when the feature is user-facing.
- Coverage does not drop below the agreed threshold.
- Generated files are validated, not merely downloaded.
- Any skipped checks are explicitly documented.

## Recommended Script Names

Backend:

```sh
make format
make lint
make typecheck
make test
make coverage
```

Frontend:

```sh
npm run format
npm run format:check
npm run lint
npm run typecheck
npm run test
npm run test:coverage
npm run test:e2e
```

Root-level later:

```sh
make check
```

`make check` should run the full quality gate for local development and CI.
