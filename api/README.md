# xpdf API

FastAPI backend for xpdf.

## Local Development

```sh
python -m venv .venv
source .venv/bin/activate
pip install -e ".[dev]"
uvicorn app.main:app --reload
```

The API runs at `http://localhost:8000`.

## Verification

```sh
ruff format --check .
ruff check .
pytest --cov=app --cov-report=term-missing
```
