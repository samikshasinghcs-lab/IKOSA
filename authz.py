"""Server-side authorisation policy.

Authentication (who the caller is) is separate from authorisation (what they may do).
Permissions are derived from roles taken from VERIFIED token claims only. Nothing a
browser supplies (role names, tenant, region, user id) is trusted.

Design rules
------------
* Least privilege: every endpoint demands one named permission.
* ``administrator`` manages the system; it does NOT receive confidential-content
  permissions (``community.restricted.read``, ``community.report.review``,
  ``confidential.read``). Those belong to ``restricted_operator`` and the case-handling
  roles, and require MFA.
* Tenant isolation: a resource carrying a tenant id is only reachable by a principal of
  the same tenant, except for explicitly cross-tenant read-only permissions.
* Region scoping: region-scoped roles may only touch resources in their regions.
"""
from __future__ import annotations

import threading
import time
from collections import defaultdict, deque
from dataclasses import dataclass
from typing import Callable

DEV_ROLE = "development_all"  # only ever assigned by development auth mode


@dataclass(frozen=True)
class Principal:
    subject: str
    roles: frozenset[str]
    scopes: frozenset[str] = frozenset()
    tenant_id: str | None = None
    regions: frozenset[str] = frozenset()
    mfa: bool = False
    issuer: str = ""
    token_id: str | None = None
    auth_method: str = "oidc"


ALL_PERMISSIONS: frozenset[str] = frozenset({
    "public.read", "data.read", "ai.query", "privacy.aggregate", "impact.run",
    "intervention.compare", "workflow.read", "workflow.run", "sources.read", "sources.write",
    "connectors.fetch", "ingestion.run", "finance.screen", "audit.read", "audit.verify",
    "audit.append", "community.report.submit", "community.restricted.read",
    "community.report.review", "confidential.read", "validation.review", "admin.configure",
})

# Permissions that expose confidential content or change consequential state: MFA required.
MFA_REQUIRED: frozenset[str] = frozenset({
    "community.restricted.read", "community.report.review", "confidential.read",
    "admin.configure", "audit.append",
})

# Read-only permissions that may cross tenant boundaries (never content-bearing).
CROSS_TENANT: frozenset[str] = frozenset({"audit.read", "audit.verify", "validation.review", "sources.read", "workflow.read", "public.read"})

# Roles whose access is confined to the regions in the verified token.
REGION_SCOPED_ROLES: frozenset[str] = frozenset({"community_representative", "institution"})

_ANALYTIC = {"public.read", "data.read", "ai.query", "workflow.read", "sources.read"}

ROLE_PERMISSIONS: dict[str, frozenset[str]] = {
    "public": frozenset({"public.read"}),
    "researcher": frozenset(_ANALYTIC | {"privacy.aggregate", "impact.run"}),
    "community_representative": frozenset({"public.read", "community.report.submit", "workflow.read"}),
    "institution": frozenset(_ANALYTIC | {"community.report.submit", "workflow.run", "finance.screen"}),
    "auditor": frozenset({"public.read", "workflow.read", "sources.read", "audit.read", "audit.verify", "audit.append", "finance.screen"}),
    "independent_reviewer": frozenset({"public.read", "workflow.read", "sources.read", "audit.read", "validation.review"}),
    "restricted_operator": frozenset({"public.read", "workflow.read", "community.report.submit", "community.restricted.read", "community.report.review", "confidential.read"}),
    # Legacy role names kept so existing tokens keep working; each maps to least privilege.
    "analyst": frozenset(_ANALYTIC | {"workflow.run", "intervention.compare", "impact.run"}),
    "planner": frozenset(_ANALYTIC | {"workflow.run", "intervention.compare"}),
    "evaluator": frozenset(_ANALYTIC | {"impact.run"}),
    "reviewer": frozenset({"public.read", "workflow.read", "workflow.run", "intervention.compare", "community.report.submit", "community.restricted.read", "community.report.review"}),
    "community_caseworker": frozenset({"public.read", "workflow.read", "community.report.submit", "community.restricted.read", "community.report.review"}),
    "data_steward": frozenset({"public.read", "data.read", "workflow.read", "sources.read", "sources.write", "connectors.fetch", "ingestion.run", "privacy.aggregate"}),
    "financial_reviewer": frozenset({"public.read", "workflow.read", "finance.screen"}),
    # System management only. Deliberately excludes confidential-content permissions.
    "administrator": frozenset({"public.read", "workflow.read", "sources.read", "sources.write", "audit.verify", "audit.read", "admin.configure"}),
    DEV_ROLE: ALL_PERMISSIONS,
}
KNOWN_ROLES: frozenset[str] = frozenset(ROLE_PERMISSIONS) - {DEV_ROLE}

_CLASS_PERMISSION = {"confidential": "confidential.read", "sensitive": "confidential.read"}


@dataclass(frozen=True)
class Decision:
    allowed: bool
    reason: str = "allowed"


class AuthorizationError(Exception):
    def __init__(self, reason: str) -> None:
        super().__init__(reason)
        self.reason = reason


def permissions_of(principal: Principal) -> frozenset[str]:
    granted: set[str] = set()
    for role in principal.roles:
        granted |= ROLE_PERMISSIONS.get(role, frozenset())
    return frozenset(granted)


def authorize(
    principal: Principal,
    permission: str,
    *,
    resource_tenant: str | None = None,
    resource_region: str | None = None,
    classification: str = "public",
    require_mfa: bool = True,
) -> Decision:
    if permission not in ALL_PERMISSIONS:
        return Decision(False, "unknown_permission")  # typos fail closed
    granted = permissions_of(principal)
    if permission not in granted:
        return Decision(False, "permission_not_granted")
    if require_mfa and permission in MFA_REQUIRED and not principal.mfa:
        return Decision(False, "mfa_required")
    needed = _CLASS_PERMISSION.get(classification)
    if needed and needed not in granted:
        return Decision(False, "classification_not_cleared")
    if needed and require_mfa and not principal.mfa:
        return Decision(False, "mfa_required")
    if resource_tenant is not None and permission not in CROSS_TENANT:
        if principal.tenant_id is None or principal.tenant_id != resource_tenant:
            return Decision(False, "tenant_mismatch")
    if resource_region is not None:
        # Region confinement applies unless a role that is not region-scoped itself grants this permission.
        unconfined = any(permission in ROLE_PERMISSIONS.get(role, frozenset()) for role in principal.roles if role not in REGION_SCOPED_ROLES)
        if not unconfined and resource_region not in principal.regions:
            return Decision(False, "region_not_permitted")
    return Decision(True)


def require(principal: Principal, permission: str, **kwargs) -> None:
    decision = authorize(principal, permission, **kwargs)
    if not decision.allowed:
        raise AuthorizationError(decision.reason)


class SlidingWindowRateLimiter:
    """In-process limiter. Correct for one worker only; use an edge/gateway limiter when scaled out."""

    def __init__(self, limit: int, window_seconds: float, clock: Callable[[], float] = time.monotonic) -> None:
        if limit < 1 or window_seconds <= 0:
            raise ValueError("limit and window must be positive")
        self._limit, self._window, self._clock = limit, window_seconds, clock
        self._events: dict[str, deque[float]] = defaultdict(deque)
        self._lock = threading.Lock()

    def allow(self, key: str) -> bool:
        now = self._clock()
        with self._lock:
            events = self._events[key]
            while events and now - events[0] >= self._window:
                events.popleft()
            if len(events) >= self._limit:
                return False
            events.append(now)
            if len(self._events) > 10_000:  # bound memory
                for stale in [k for k, v in self._events.items() if not v][:5000]:
                    self._events.pop(stale, None)
            return True
