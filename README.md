# NetPulse Full-Stack Starter

A side-by-side FastAPI backend and React + Vite + TypeScript frontend.

## Requirements

- Python 3.10+
- Node.js 20.19+ or 22.12+

## Run the backend

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install -e backend
uvicorn app.main:app --reload --app-dir backend
```

The API is available at `http://localhost:8000`; interactive documentation is at
`http://localhost:8000/docs`. The health endpoint is `GET /health`.

## Run the frontend

In another terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Vite serves the frontend at `http://localhost:5173` (also accessible at
`http://127.0.0.1:5173`). Its initial page displays the backend health status.
The backend permits both local development origins. Configure the API base URL with
`VITE_API_BASE_URL` in `frontend/.env`; see `frontend/.env.example`.

## Versioning

Use semantic versioning for releases and annotated Git tags. This starter was
created in an empty workspace, so it does not create or push a backend baseline
tag. Tag a verified backend baseline before making frontend changes when
continuing an existing project.
