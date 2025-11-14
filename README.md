# Ideas Project

A monorepo with `frontend` (Vite + React + TS) and `backend` (FastAPI) following the course baseline stack.

## Frontend
- React 18 + TypeScript + Vite
- Tailwind CSS (dark mode via `class`), shadcn-ready
- React Router v6, Redux Toolkit, React Query
- Axios client with interceptors
- Vitest + Testing Library

### Quickstart
1. Install Node.js 18+ (if not already).
2. In PowerShell:

```powershell
cd frontend
npm install
npm run dev
```

Set `VITE_API_URL` in `frontend/.env` if backend runs on a custom port.

## Backend
- FastAPI + Pydantic
- httpx (for external calls), Supabase client (optional), OpenAI SDK (optional)
- dotenv for local env
- pytest tests

### Quickstart
1. Ensure Python 3.12 is installed.
2. Create a virtual environment and install deps:

```powershell
cd backend
python -m venv .venv; .\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload
```

### Run tests
```powershell
cd backend
pytest -q
```

## Environment
- Backend expects `.env` in `backend` (see `.env.example`).
- Frontend accepts `VITE_API_URL`.

## Notes
- The backend enables CORS for `http://localhost:5173` by default.
- Replace in-memory ideas with Supabase tables when ready.