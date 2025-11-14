from pydantic import BaseSettings


class Settings(BaseSettings):
    FRONTEND_URL: str = "http://localhost:5173"
    SUPABASE_URL: str | None = None
    SUPABASE_ANON_KEY: str | None = None
    OPENAI_API_KEY: str | None = None

    model_config = {
        "env_file": ".env",
        "env_file_encoding": "utf-8",
    }


settings = Settings()
