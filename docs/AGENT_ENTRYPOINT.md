# Agent Entrypoint

This is the starting document for any AI agent working on xpdf. Follow it before implementing a feature, delegating work, reviewing code, or committing changes.

## Operating Model

The human owner should only need to merge completed work. Agents are responsible for planning, implementation, verification, review, and committing their own finished changes.

Agents must:

- Break features into trackable tasks.
- Keep task files updated as work progresses.
- Use subagents for focused implementation, testing, and review work when useful.
- Verify code with formatting, linting, tests, coverage, and end-to-end checks.
- Review the meaningfulness of tests, not only whether tests pass.
- Commit only when the feature is complete and verified.

## Required Reading Order

Before starting work, read:

1. `docs/PROJECT_PLAN.md`
2. `docs/FEATURES.md`
3. `docs/QUALITY.md`
4. `docs/TASK_WORKFLOW.md`
5. The relevant feature tracker in `tasks/<feature_name>/TRACKER.md`

If the feature folder does not exist yet, create it using the structure in `docs/TASK_WORKFLOW.md`.

## Feature Workflow

### 1. Understand the Feature

Define the feature in user-visible terms.

Capture:

- What behavior should exist when the feature is done.
- Which API endpoints, frontend routes, services, or tests are likely affected.
- What should not change.
- Known risks or open decisions.

Write this into `tasks/<feature_name>/TRACKER.md`.

### 2. Break the Feature Into Tasks

Create one Markdown file per meaningful task inside `tasks/<feature_name>/`.

Use task files for work that can be independently assigned, reviewed, and verified.

Examples:

- `01_backend_foundation.md`
- `02_pdf_service.md`
- `03_frontend_workflow.md`
- `04_tests.md`
- `05_documentation.md`
- `06_review_and_hardening.md`

Each task file must include:

- Objective.
- Scope.
- Files likely affected.
- Acceptance criteria.
- Verification commands.
- Completion notes.

Update `TRACKER.md` with every task and tick items only when completed.

### 3. Assign Subagents

Use subagents when the feature is large enough to benefit from parallel or specialized work.

Recommended subagent roles:

- `planner`: breaks the feature into task files and acceptance criteria.
- `backend`: implements API, services, validation, and backend tests.
- `frontend`: implements routes, components, API client usage, and UI tests.
- `test`: strengthens test coverage, fixtures, integration checks, and Playwright flows.
- `reviewer`: performs code review after implementation.
- `quality`: runs quality gates and checks coverage, linting, formatting, and E2E reliability.

Subagents must work from task files, not vague instructions. Their outputs must update the relevant task file with completion notes and verification evidence.

### 4. Implement the Tasks

Implementation agents should:

- Inspect existing code before editing.
- Keep changes scoped to their task.
- Reuse project patterns.
- Add tests with the code change, not after as an afterthought.
- Avoid unrelated refactors.
- Update task status as soon as a task is actually done.

Do not mark a task complete until its acceptance criteria and verification steps pass.

### 5. Verify Quality

Run the checks defined in `docs/QUALITY.md`.

Minimum expected local gate:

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

If a command is not yet available, record that in the feature tracker with the reason and the replacement check used.

Quality verification must consider:

- Formatting.
- Linting.
- Type checking.
- Unit tests.
- Integration tests.
- Test coverage.
- Meaningfulness of assertions.
- Playwright end-to-end coverage for user-facing flows.
- API response shape.
- PDF output validity.
- Accessibility and error states where relevant.

### 6. Run a Review Agent

Before committing, spin a reviewer agent or perform a dedicated review pass.

The reviewer must look for:

- Behavioral bugs.
- Missing validation.
- Poor error handling.
- Unsafe file handling.
- Weak or meaningless tests.
- Coverage gaps.
- Frontend states not covered by tests.
- API contract drift.
- Playwright tests that are flaky or too shallow.
- Unrelated code churn.

Review findings must be recorded in `tasks/<feature_name>/REVIEW.md`.

If findings require code changes, update the relevant task files and rerun verification.

### 7. Commit When Satisfied

Agents may commit changes only after:

- Every task in `TRACKER.md` is complete.
- Required quality checks pass or justified exceptions are documented.
- Review findings are resolved or explicitly accepted.
- The working tree contains only intended changes for the feature.

Commit message format:

```text
<feature_name>: <short description>
```

Example:

```text
project_setup: scaffold api and web foundations
```

After committing, update `TRACKER.md` with:

- Commit hash.
- Verification summary.
- Known follow-ups, if any.

## Completion Standard

A feature is ready for the human owner to merge when:

- The feature works.
- Task tracker is fully updated.
- Tests are meaningful and passing.
- Coverage is acceptable for the risk level.
- End-to-end tests cover user-facing workflows.
- Code review has been performed.
- The agent has committed the finished changes.

