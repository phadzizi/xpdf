.PHONY: backend-format backend-lint backend-test backend-coverage frontend-format frontend-lint frontend-typecheck frontend-test frontend-coverage frontend-e2e check

backend-format:
	cd api && ruff format --check .

backend-lint:
	cd api && ruff check .

backend-test:
	cd api && pytest

backend-coverage:
	cd api && pytest --cov=app --cov-report=term-missing

frontend-format:
	cd web && npm run format:check

frontend-lint:
	cd web && npm run lint

frontend-typecheck:
	cd web && npm run typecheck

frontend-test:
	cd web && npm run test

frontend-coverage:
	cd web && npm run test:coverage

frontend-e2e:
	cd web && npm run test:e2e

check: backend-format backend-lint backend-coverage frontend-format frontend-lint frontend-typecheck frontend-test frontend-e2e
