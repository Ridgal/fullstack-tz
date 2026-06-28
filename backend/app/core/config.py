import os
from dataclasses import dataclass, field
from functools import lru_cache


def _get_cors_origins() -> list[str]:
    raw_origins = os.getenv(
        "BACKEND_CORS_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173",
    )
    return [origin.strip() for origin in raw_origins.split(",") if origin.strip()]


@dataclass(frozen=True)
class Settings:
    app_title: str = os.getenv("APP_TITLE", "Internal Requests API")
    database_url: str = os.getenv("DATABASE_URL", "sqlite:///./database.db")
    admin_username: str = os.getenv("ADMIN_USERNAME", "admin")
    admin_password: str = os.getenv("ADMIN_PASSWORD", "admin")
    secret_key: str = os.getenv("SECRET_KEY", "dev-secret-key")
    algorithm: str = os.getenv("JWT_ALGORITHM", "HS256")
    access_token_expire_minutes: int = int(
        os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "60")
    )
    cors_origins: list[str] = field(default_factory=_get_cors_origins)


@lru_cache
def get_settings() -> Settings:
    return Settings()


settings = get_settings()
