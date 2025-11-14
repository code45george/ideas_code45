from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import health, ideas
from .config import settings

app = FastAPI(title="Ideas API", version="0.1.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router, prefix="/health", tags=["health"])
app.include_router(ideas.router, prefix="/ideas", tags=["ideas"])

# Uvicorn entrypoint: `uvicorn app.main:app --reload`
