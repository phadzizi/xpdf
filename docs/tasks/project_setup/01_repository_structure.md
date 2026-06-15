# Task: Repository Structure

## Objective

Create the initial folder structure for the xpdf API, frontend, docs, and task tracking system.

## Scope

- Included:
  - `api/`
  - `web/`
  - `docs/`
  - `tasks/`
  - feature task folder conventions
- Excluded:
  - framework-specific scaffold files
  - dependency installation

## Likely Files

- `api/`
- `web/`
- `docs/`
- `tasks/`

## Acceptance Criteria

- [x] Project has separate API and frontend folders.
- [x] Documentation lives under `docs/`.
- [x] Feature task tracking lives under `tasks/<feature_name>/`.
- [x] Project setup tracker exists.

## Verification

- [x] Run `find . -maxdepth 3 -type d | sort`.
- [x] Confirm expected folders exist.

## Notes

This task establishes the working layout for all future features.

## Completion

- Status: Complete
- Completed by: Codex
- Completed at: 2026-06-15
- Verification evidence: `find . -maxdepth 3 -type d | sort` showed `api/`, `web/`, `docs/`, `tasks/`, and `tasks/project_setup/`.
