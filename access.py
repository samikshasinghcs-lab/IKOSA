"""Framework-independent authentication + authorisation decisions.

Kept free of FastAPI so the logic is unit-testable without the web stack. ``security.py`` is a
thin adapter that turns ``AccessDenied`` into HTTP responses.

Rules enforced here
-------------------
* Roles come only from a cryptographically verified token (or the explicit development token).
* A wildcard scope carries no authority. Authority comes from role -> permission policy in authz.py.
* ``administrator`` manages the system and holds NO confidential-content permission.
* Confidential permissions additionally require MFA evidence in the verified token.
"""
from __future__ import annotations

import hmac
from dataclasses import dataclass

from .authz import DEV_ROLE, Principal, authorize
from .oidc import KeyResolver, KeyUnavailable, OidcConfig, TokenError, principal_from_claims, verify_token


@dataclass
class AccessDenied(Exception):
    status_code: int
    detail: str

    def __str__(self) -> str:  # pragma: no cover - trivial
        return f"{self.status_code}: {self.detail}"


def authenticate(
    token: str | None,
    *,
    auth_mode: str,
    dev_token: str = "",
    oidc_config: OidcConfig | None = None,
    resolver: KeyResolver | None = None,
) -> Principal:
    if not token:
        raise AccessDenied(401, "Bearer authentication required")

    if auth_mode == "development":
        if not dev_token:
            raise AccessDenied(503, "Authentication is not configured. Protected operations fail closed.")
        if not hmac.compare_digest(token, dev_token):
            raise AccessDenied(401, "Invalid development credential")
        return Principal(
            subject="local-development-operator",
            roles=frozenset({DEV_ROLE}),
            mfa=True,
            auth_method="development",
        )

    if auth_mode != "oidc" or oidc_config is None or resolver is None:
        raise AccessDenied(503, "Authentication is not configured. Protected operations fail closed.")

    try:
        claims = verify_token(token, oidc_config, resolver)
    except KeyUnavailable as exc:
        raise AccessDenied(503, "Identity provider keys unavailable. Protected operations fail closed.") from exc
    except TokenError as exc:
        # exc.code is machine readable and never contains token text.
        raise AccessDenied(401, "Invalid or expired identity token") from exc
    return principal_from_claims(claims, oidc_config)


def require_permission(principal: Principal, permission: str) -> Principal:
    decision = authorize(principal, permission)
    if not decision.allowed:
        raise AccessDenied(403, f"Not permitted ({decision.reason})")
    return principal
