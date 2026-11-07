from __future__ import annotations

import os
from dataclasses import dataclass
from pathlib import Path

from dotenv import load_dotenv

load_dotenv()


@dataclass(frozen=True)
class Settings:
    database_url: str = os.getenv("IKOSA_DATABASE_URL", "")
    database_path: str = os.getenv("IKOSA_DATABASE_PATH", "./data/ikosa.sqlite3")
    auth_mode: str = os.getenv("IKOSA_AUTH_MODE", "oidc").lower()
    oidc_issuer: str = os.getenv("IKOSA_OIDC_ISSUER", "")
    oidc_audience: str = os.getenv("IKOSA_OIDC_AUDIENCE", "")
    oidc_jwks_url: str = os.getenv("IKOSA_OIDC_JWKS_URL", "")
    dev_token: str = os.getenv("IKOSA_DEV_BEARER_TOKEN", "")
    llm_base_url: str = os.getenv("IKOSA_LLM_BASE_URL", "")
    llm_api_key: str = os.getenv("IKOSA_LLM_API_KEY", "")
    llm_model: str = os.getenv("IKOSA_LLM_MODEL", "")
    llm_timeout_seconds: float = float(os.getenv("IKOSA_LLM_TIMEOUT_SECONDS", "45"))
    llm_allow_internal_evidence: bool = os.getenv("IKOSA_LLM_ALLOW_INTERNAL_EVIDENCE", "false").lower() == "true"
    allowed_origins: tuple[str, ...] = tuple(
        item.strip() for item in os.getenv("IKOSA_ALLOWED_ORIGINS", "http://localhost:3000").split(",") if item.strip()
    )

    def ensure_database_directory(self) -> None:
        Path(self.database_path).expanduser().resolve().parent.mkdir(parents=True, exist_ok=True)


settings = Settings()
