# xpdf

xpdf is a browser-based PDF utility app with a FastAPI backend and React/Vite frontend.

## Local Development

Run both apps with Docker Compose:

```sh
docker compose up --build
```

- Frontend: `http://localhost:5173`
- API: `http://localhost:8000`
- API docs: `http://localhost:8000/docs`

Run the local quality gate:

```sh
make check
```
