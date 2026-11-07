"""Wiring tests: access.py decisions + static contract on main.py routes.

Runs without FastAPI. Proves the policy; it does NOT prove HTTP behaviour end to end
(that needs the FastAPI test client in CI).
"""
from __future__ import annotations

import json
import re
import time
import unittest
from pathlib import Path

import jwt
from cryptography.hazmat.primitives.asymmetric import rsa

from app.access import AccessDenied, authenticate, require_permission
from app.authz import ALL_PERMISSIONS, ROLE_PERMISSIONS
from app.oidc import JwksKeyResolver, OidcConfig

ISS, AUD = "https://idp.test.invalid/realms/ikosa", "ikosa-api"
CONFIDENTIAL = {"community.restricted.read", "community.report.review", "confidential.read"}
KEY = rsa.generate_private_key(public_exponent=65537, key_size=2048)
CFG = OidcConfig(issuer=ISS, audience=AUD)


def _resolver():
    jwk = json.loads(jwt.algorithms.RSAAlgorithm.to_jwk(KEY.public_key()))
    jwk.update({"kid": "k1", "use": "sig", "alg": "RS256"})
    return JwksKeyResolver("https://idp.test.invalid/jwks", fetch=lambda url, timeout: {"keys": [jwk]})


def _token(**extra):
    now = int(time.time())
    claims = {"iss": ISS, "aud": AUD, "sub": "user-1", "iat": now, "exp": now + 600, **extra}
    return jwt.encode(claims, KEY, algorithm="RS256", headers={"kid": "k1"})


def _auth(token):
    return authenticate(token, auth_mode="oidc", oidc_config=CFG, resolver=_resolver())


class WildcardScope(unittest.TestCase):
    def test_wildcard_scope_grants_nothing(self):
        p = _auth(_token(scope="* openid"))
        for perm in ALL_PERMISSIONS - {"public.read"}:
            with self.assertRaises(AccessDenied, msg=perm):
                require_permission(p, perm)

    def test_unknown_role_grants_nothing(self):
        p = _auth(_token(roles=["superuser"]))
        with self.assertRaises(AccessDenied):
            require_permission(p, "finance.screen")


class AdministratorBoundary(unittest.TestCase):
    def test_policy_table_excludes_confidential(self):
        self.assertFalse(CONFIDENTIAL & ROLE_PERMISSIONS["administrator"])

    def test_admin_token_cannot_read_confidential(self):
        p = _auth(_token(roles=["administrator"], amr=["mfa"]))
        for perm in CONFIDENTIAL:
            with self.assertRaises(AccessDenied):
                require_permission(p, perm)

    def test_admin_can_manage_sources(self):
        p = _auth(_token(roles=["administrator"]))
        require_permission(p, "sources.write")


class ConfidentialNeedsMfa(unittest.TestCase):
    def test_reviewer_without_mfa_denied(self):
        p = _auth(_token(roles=["reviewer"]))
        with self.assertRaises(AccessDenied) as cm:
            require_permission(p, "community.restricted.read")
        self.assertEqual(cm.exception.status_code, 403)

    def test_reviewer_with_mfa_allowed(self):
        p = _auth(_token(roles=["reviewer"], amr=["mfa"]))
        require_permission(p, "community.restricted.read")


class Authentication(unittest.TestCase):
    def test_missing_token_401(self):
        with self.assertRaises(AccessDenied) as cm:
            authenticate(None, auth_mode="oidc", oidc_config=CFG, resolver=_resolver())
        self.assertEqual(cm.exception.status_code, 401)

    def test_bad_token_401(self):
        with self.assertRaises(AccessDenied) as cm:
            _auth("not.a.jwt")
        self.assertEqual(cm.exception.status_code, 401)

    def test_unconfigured_oidc_fails_closed_503(self):
        with self.assertRaises(AccessDenied) as cm:
            authenticate("x", auth_mode="oidc")
        self.assertEqual(cm.exception.status_code, 503)

    def test_dev_mode_requires_configured_token(self):
        with self.assertRaises(AccessDenied) as cm:
            authenticate("x", auth_mode="development", dev_token="")
        self.assertEqual(cm.exception.status_code, 503)
        with self.assertRaises(AccessDenied) as cm:
            authenticate("wrong", auth_mode="development", dev_token="right-secret")
        self.assertEqual(cm.exception.status_code, 401)
        require_permission(authenticate("right-secret", auth_mode="development", dev_token="right-secret"), "finance.screen")

    def test_unknown_auth_mode_fails_closed(self):
        with self.assertRaises(AccessDenied):
            authenticate("x", auth_mode="none")


class MainRouteContract(unittest.TestCase):
    """Static checks on main.py so the old role-list pattern cannot silently return."""

    src = (Path(__file__).resolve().parents[1] / "app" / "main.py").read_text()

    def test_no_legacy_role_lists(self):
        self.assertNotIn("require_roles", self.src)
        self.assertNotIn('"administrator"', self.src)

    def test_every_permission_is_real(self):
        used = re.findall(r'require_permission\("([^"]+)"\)', self.src)
        self.assertGreaterEqual(len(used), 12)
        for perm in used:
            self.assertIn(perm, ALL_PERMISSIONS)


if __name__ == "__main__":
    unittest.main()
