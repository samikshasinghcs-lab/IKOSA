"""FastAPI adapter over app.access (all decision logic lives there and is unit-tested)."""
from __future__ import annotations

from functools import lru_cache

from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from .access import AccessDenied, authenticate, require_permission as _require_permission
from .authz import Principal
from .config import settings
from .oidc import JwksKeyResolver, OidcConfig

bearer = HTTPBearer(auto_error=False)

__all__ = ["Principal", "get_principal", "require_permission"]


@lru_cache(maxsize=1)
def _oidc() -> tuple[OidcConfig, JwksKeyResolver] | None:
    if not (settings.oidc_issuer and settings.oidc_audience and settings.oidc_jwks_url):
        return None
    return OidcConfig(issuer=settings.oidc_issuer, audience=settings.oidc_audience), JwksKeyResolver(settings.oidc_jwks_url)


def get_principal(credentials: HTTPAuthorizationCredentials | None = Depends(bearer)) -> Principal:
    if credentials is not None and credentials.scheme.lower() != "bearer":
        credentials = None
    oidc = _oidc() if settings.auth_mode == "oidc" else None
    try:
        return authenticate(
            credentials.credentials if credentials else None,
            auth_mode=settings.auth_mode,
            dev_token=settings.dev_token,
            oidc_config=oidc[0] if oidc else None,
            resolver=oidc[1] if oidc else None,
        )
    except AccessDenied as exc:
        raise HTTPException(status_code=exc.status_code, detail=exc.detail) from exc


def require_permission(permission: str):
    def dependency(principal: Principal = Depends(get_principal)) -> Principal:
        try:
            return _require_permission(principal, permission)
        except AccessDenied as exc:
            raise HTTPException(status_code=exc.status_code, detail=exc.detail) from exc

    return dependency
