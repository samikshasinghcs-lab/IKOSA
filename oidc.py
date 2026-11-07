"""OIDC access-token verification and claim-to-principal mapping.

Pure module: depends only on PyJWT and the standard library, so it can be tested
without a web framework or a live identity provider.

Security properties enforced here
---------------------------------
* Asymmetric algorithm allowlist only. ``none`` and HMAC (``HS*``) are rejected at
  configuration time, which blocks algorithm-confusion attacks.
* Header key-injection fields (``jku``, ``x5u``, ``jwk``) are rejected: keys come only
  from the operator-configured JWKS endpoint.
* Issuer, audience, signature, ``exp``, ``iat`` and ``sub`` are mandatory; ``nbf`` is
  enforced when present; bounded clock-skew leeway; optional maximum token lifetime and
  authorised-party (``azp``) pinning.
* JWKS cache with TTL, forced refresh on unknown ``kid`` (rate limited) to support key
  rotation, bounded stale-key use during IdP outages, and fail-closed behaviour.
* Roles, tenant and regions are derived ONLY from verified claims.
"""
from __future__ import annotations

import json
import re
import threading
import time
import urllib.request
from dataclasses import dataclass, field
from typing import Any, Callable, Protocol

import jwt

from .authz import KNOWN_ROLES, Principal

_FORBIDDEN_HEADER_FIELDS = ("jku", "x5u", "jwk")
_TENANT_RE = re.compile(r"^[A-Za-z0-9_.:-]{1,64}$")
_REGION_RE = re.compile(r"^[A-Za-z0-9_.:-]{1,64}$")
_MFA_AMR = frozenset({"mfa", "otp", "hwk", "swk", "fido", "webauthn"})


class TokenError(Exception):
    """Authentication failure. ``code`` is machine-readable; never include token text."""

    def __init__(self, code: str, message: str = "") -> None:
        super().__init__(message or code)
        self.code = code


class KeyUnavailable(Exception):
    """The signing keys could not be obtained (IdP outage). Fail closed; surface as 503."""


@dataclass(frozen=True)
class OidcConfig:
    issuer: str
    audience: str
    algorithms: tuple[str, ...] = ("RS256", "ES256", "PS256")
    leeway_seconds: int = 30
    max_token_lifetime_seconds: int = 3600  # 0 disables the check
    roles_client_id: str = ""  # Keycloak: resource_access[<client>].roles
    tenant_claim: str = "tenant_id"
    regions_claim: str = "regions"
    required_azp: str = ""
    mfa_acr_values: tuple[str, ...] = ()

    def __post_init__(self) -> None:
        if not self.issuer or not self.audience:
            raise ValueError("OIDC issuer and audience are required")
        if not self.algorithms:
            raise ValueError("At least one signing algorithm must be allowed")
        for alg in self.algorithms:
            if alg.lower() == "none" or alg.upper().startswith("HS"):
                raise ValueError(f"Algorithm {alg!r} is not permitted; only asymmetric algorithms may be allowed")
        if not 0 <= self.leeway_seconds <= 300:
            raise ValueError("leeway_seconds must be between 0 and 300")


class KeyResolver(Protocol):
    def get_key(self, token: str, header: dict[str, Any]) -> Any: ...


def _default_fetch(url: str, timeout: float) -> dict[str, Any]:
    if not url.lower().startswith("https://"):
        raise KeyUnavailable("JWKS URL must use HTTPS")
    request = urllib.request.Request(url, headers={"Accept": "application/json", "User-Agent": "ikosa-oidc/1"})
    with urllib.request.urlopen(request, timeout=timeout) as response:  # noqa: S310 (https enforced above)
        raw = response.read(1_000_000 + 1)
    if len(raw) > 1_000_000:
        raise KeyUnavailable("JWKS document too large")
    return json.loads(raw.decode("utf-8"))


class JwksKeyResolver:
    """JWKS cache supporting rotation. Thread-safe. Network access is injectable for tests."""

    def __init__(
        self,
        jwks_url: str,
        *,
        fetch: Callable[[str, float], dict[str, Any]] | None = None,
        clock: Callable[[], float] = time.time,
        cache_ttl_seconds: float = 300.0,
        min_refresh_interval_seconds: float = 30.0,
        max_stale_seconds: float = 3600.0,
        timeout_seconds: float = 5.0,
    ) -> None:
        self._url = jwks_url
        self._fetch = fetch or _default_fetch
        self._clock = clock
        self._ttl = cache_ttl_seconds
        self._min_refresh = min_refresh_interval_seconds
        self._max_stale = max_stale_seconds
        self._timeout = timeout_seconds
        self._keys: dict[str, Any] = {}
        self._fetched_at: float | None = None
        self._last_attempt: float | None = None
        self._lock = threading.Lock()

    def _refresh_locked(self) -> None:
        now = self._clock()
        self._last_attempt = now
        document = self._fetch(self._url, self._timeout)
        keys: dict[str, Any] = {}
        for item in document.get("keys", []):
            if not isinstance(item, dict) or "kid" not in item:
                continue
            if item.get("use", "sig") != "sig":
                continue
            try:
                keys[str(item["kid"])] = jwt.PyJWK.from_dict(item).key
            except Exception:  # unparsable or unsupported key: skip, never trust partially
                continue
        if not keys:
            raise KeyUnavailable("JWKS contained no usable signing keys")
        self._keys = keys
        self._fetched_at = now

    def get_key(self, token: str, header: dict[str, Any]) -> Any:
        kid = header.get("kid")
        if not isinstance(kid, str) or not kid:
            raise TokenError("missing_kid", "Token header has no key id")
        with self._lock:
            now = self._clock()
            stale = self._fetched_at is None or (now - self._fetched_at) >= self._ttl
            unknown = kid not in self._keys
            can_retry = self._last_attempt is None or (now - self._last_attempt) >= self._min_refresh
            if (stale or unknown) and can_retry:
                try:
                    self._refresh_locked()
                except KeyUnavailable:
                    self._enforce_stale_limit(now)
                except Exception as exc:  # network/parse failure
                    self._enforce_stale_limit(now, exc)
            elif stale and not can_retry:
                self._enforce_stale_limit(now)
            key = self._keys.get(kid)
        if key is None:
            raise TokenError("unknown_key", "Signing key id is not published by the identity provider")
        return key

    def _enforce_stale_limit(self, now: float, cause: Exception | None = None) -> None:
        if self._fetched_at is None or (now - self._fetched_at) > self._max_stale:
            self._keys = {}
            raise KeyUnavailable("Identity provider keys unavailable and cache expired") from cause


def verify_token(token: str, config: OidcConfig, resolver: KeyResolver) -> dict[str, Any]:
    """Return verified claims or raise TokenError / KeyUnavailable."""
    if not isinstance(token, str) or not token or len(token) > 16_384:
        raise TokenError("malformed", "Token missing or oversized")
    try:
        header = jwt.get_unverified_header(token)
    except jwt.PyJWTError as exc:
        raise TokenError("malformed", "Token header could not be parsed") from exc
    alg = header.get("alg")
    if alg not in config.algorithms:
        raise TokenError("alg_not_allowed", "Signing algorithm is not allowed")
    if any(field_name in header for field_name in _FORBIDDEN_HEADER_FIELDS):
        raise TokenError("header_key_injection", "Token header carries key material or key URLs")
    key = resolver.get_key(token, header)
    try:
        claims = jwt.decode(
            token,
            key,
            algorithms=[alg],
            issuer=config.issuer,
            audience=config.audience,
            leeway=config.leeway_seconds,
            options={"require": ["exp", "iat", "sub", "iss", "aud"]},
        )
    except jwt.ExpiredSignatureError as exc:
        raise TokenError("expired", "Token expired") from exc
    except jwt.InvalidIssuerError as exc:
        raise TokenError("bad_issuer", "Issuer mismatch") from exc
    except jwt.InvalidAudienceError as exc:
        raise TokenError("bad_audience", "Audience mismatch") from exc
    except jwt.ImmatureSignatureError as exc:
        raise TokenError("not_yet_valid", "Token not yet valid") from exc
    except jwt.InvalidSignatureError as exc:
        raise TokenError("bad_signature", "Signature verification failed") from exc
    except jwt.PyJWTError as exc:
        raise TokenError("invalid", "Token failed validation") from exc

    subject = claims.get("sub")
    if not isinstance(subject, str) or not subject.strip():
        raise TokenError("bad_subject", "Subject claim invalid")
    if config.max_token_lifetime_seconds:
        lifetime = float(claims["exp"]) - float(claims["iat"])
        if lifetime > config.max_token_lifetime_seconds + config.leeway_seconds:
            raise TokenError("lifetime_exceeded", "Token lifetime exceeds policy")
    if config.required_azp and claims.get("azp") != config.required_azp:
        raise TokenError("bad_azp", "Authorised party mismatch")
    return claims


def _as_str_list(value: Any) -> list[str]:
    if isinstance(value, str):
        return value.split()
    if isinstance(value, (list, tuple)):
        return [str(item) for item in value if isinstance(item, (str, int))]
    return []


def principal_from_claims(claims: dict[str, Any], config: OidcConfig) -> Principal:
    """Derive the Principal strictly from verified claims. Unknown roles are discarded."""
    raw_roles: list[str] = _as_str_list(claims.get("roles"))
    realm_access = claims.get("realm_access")
    if isinstance(realm_access, dict):
        raw_roles += _as_str_list(realm_access.get("roles"))
    client_id = config.roles_client_id or config.audience
    resource_access = claims.get("resource_access")
    if isinstance(resource_access, dict) and isinstance(resource_access.get(client_id), dict):
        raw_roles += _as_str_list(resource_access[client_id].get("roles"))
    roles = frozenset(role for role in raw_roles if role in KNOWN_ROLES)

    scopes = frozenset(_as_str_list(claims.get("scope")) + _as_str_list(claims.get("scp")))
    scopes = frozenset(s for s in scopes if s != "*")  # a wildcard scope carries no authority here

    tenant = claims.get(config.tenant_claim)
    tenant_id = tenant if isinstance(tenant, str) and _TENANT_RE.match(tenant) else None
    regions = frozenset(r for r in _as_str_list(claims.get(config.regions_claim)) if _REGION_RE.match(r))

    amr = set(_as_str_list(claims.get("amr")))
    mfa = bool(amr & _MFA_AMR) or (bool(config.mfa_acr_values) and claims.get("acr") in config.mfa_acr_values)
    return Principal(
        subject=str(claims["sub"]),
        roles=roles,
        scopes=scopes,
        tenant_id=tenant_id,
        regions=regions,
        mfa=mfa,
        issuer=str(claims.get("iss", "")),
        token_id=str(claims["jti"]) if "jti" in claims else None,
        auth_method="oidc",
    )
