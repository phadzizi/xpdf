# Task Workflow

This document defines how feature work is organized under `tasks/`.

## Folder Layout

Every feature gets a folder:

```text
tasks/
  <feature_name>/
    TRACKER.md
    REVIEW.md
    01_<task_name>.md
    02_<task_name>.md
    03_<task_name>.md
```

Use lowercase snake case for feature folders:

- `project_setup`
- `metadata_tool`
- `merge_pdfs`
- `split_pdf`
- `extract_pages`
- `frontend_shell`
- `quality_gate`

## Tracker File

Each feature folder must contain `TRACKER.md`.

The tracker is the source of truth for:

- Feature objective.
- Scope.
- Task list.
- Current status.
- Verification status.
- Review status.
- Commit status.

Task checkboxes should be ticked only after the corresponding task file has been completed and verified.

## Task File Template

Use this template for every task file:

```md
# Task: <Task Name>

## Objective

What this task should accomplish.

## Scope

- Included:
- Excluded:

## Likely Files

- `path/to/file`

## Acceptance Criteria

- [ ] ...
- [ ] ...

## Verification

- [ ] Run `...`
- [ ] Confirm `...`

## Notes

Implementation notes, tradeoffs, and relevant context.

## Completion

- Status: Not started
- Completed by:
- Completed at:
- Verification evidence:
```

## Review File

Each feature folder must contain `REVIEW.md`.

Use this structure:

```md
# Review: <Feature Name>

## Review Scope

- Files reviewed:
- Behavior reviewed:

## Findings

- [ ] No findings.

## Test Quality

- Are tests meaningful?
- Do tests assert behavior rather than implementation details?
- Are important failure cases covered?
- Is coverage acceptable?

## E2E Coverage

- Playwright flows reviewed:
- Missing flows:

## Resolution

- Findings resolved:
- Risks accepted:

## Reviewer Signoff

- Reviewer:
- Date:
- Status:
```

## Task Status Values

Use these statuses in task files and trackers:

- `Not started`
- `In progress`
- `Blocked`
- `Implemented`
- `Verified`
- `Complete`

Do not use `Complete` until verification has passed.

## Feature Naming

Feature names should describe the product capability, not the implementation detail.

Good:

- `merge_pdfs`
- `metadata_tool`
- `project_setup`

Avoid:

- `add_files`
- `new_endpoint`
- `misc_changes`

## Verification Rules

Every feature must state which checks apply.

Common checks:

- Format.
- Lint.
- Typecheck.
- Unit tests.
- Integration tests.
- Coverage.
- Playwright E2E tests.
- Manual verification.

If a check does not apply, write why.

Example:

```md
- Playwright E2E: Not applicable. This task only adds backend range parsing.
```

## Commit Rules

Agents can commit completed feature work.

Before committing:

- Review `git status`.
- Ensure unrelated changes are not included.
- Ensure task tracker is updated.
- Ensure review notes are updated.
- Ensure verification results are recorded.

Commit message:

```text
<feature_name>: <summary>
```

Do not commit incomplete or unverified work unless the task explicitly documents a checkpoint commit policy.

