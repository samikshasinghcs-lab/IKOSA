"""Identity and authorisation tests using a LOCAL test issuer (generated keys, fake JWKS fetch).

These prove the verification logic. They do not prove a live identity provider works;
live tenant login remains pending operator provisioning (see OIDC_CONFIGURATION_GUIDE.md).
"""
from __future__ import annotations

import base64
import json
import time
import unittest

import jwt
from cryptography.hazmat.primitives import serialization
from cryptography.hazmat.primitives.asymmetric import ec, rsa

from app.authz import (DEV_ROLE, KNOWN_ROLES, Principal, SlidingWindowRateLimiter, authorize, permissions_of)
from app.oidc import (JwksKeyResolver, KeyUnavailable, OidcConfig, TokenError, principal_from_claims, verify_token)

ISS, AUD = "https://idp.test.invalid/realms/ikosa", "ikosa-api"


def _rsa():
    return rsa.generate_private_key(public_exponent=65537, key_size=2048)


def _jwk(private_key, kid, alg="RS256"):
    data = json.loads(jwt.algorithms.RSAAlgorithm.to_jwk(private_key.public_key()))
    data.update({"kid": kid, "use": "sig", "alg": alg})
    return data


class FakeIdp:
    def __init__(self):
        self.keys = {"k1": _rsa()}
        self.fail = False
        self.fetches = 0

    def document(self):
        return {"keys": [_jwk(k, kid) for kid, k in self.keys.items()]}

    def fetch(self, url, timeout):
        self.fetches += 1
        if self.fail:
            raise OSError("idp down")
        return self.document()

    def token(self, kid="k1", alg="RS256", **overrides):
        now = int(time.time())
        claims = {"iss": ISS, "aud": AUD, "sub": "user-1", "iat": now, "exp": now + 600, "roles": ["researcher"]}
        claims.update(overrides)
        claims = {k: v for k, v in claims.items() if v is not None}
        return jwt.encode(claims, self.keys[kid], algorithm=alg, headers={"kid": kid})


class OidcVerificationTests(unittest.TestCase):
    def setUp(self):
        self.idp = FakeIdp()
        self.clock = [1000.0]
        self.resolver = JwksKeyResolver("https://idp.test.invalid/jwks", fetch=self.idp.fetch, clock=lambda: self.clock[0])
        self.cfg = OidcConfig(issuer=ISS, audience=AUD)

    def verify(self, token):
        return verify_token(token, self.cfg, self.resolver)

    def code(self, token):
        with self.assertRaises(TokenError) as caught:
            self.verify(token)
        return caught.exception.code

    def test_valid_token_accepted(self):
        self.assertEqual(self.verify(self.idp.token())["sub"], "user-1")

    def test_wrong_issuer_rejected(self):
        self.assertEqual(self.code(self.idp.token(iss="https://evil.invalid/realms/x")), "bad_issuer")

    def test_wrong_audience_rejected(self):
        self.assertEqual(self.code(self.idp.token(aud="another-api")), "bad_audience")

    def test_expired_token_rejected(self):
        now = int(time.time())
        self.assertEqual(self.code(self.idp.token(iat=now - 4000, exp=now - 3000)), "expired")

    def test_not_before_in_future_rejected(self):
        self.assertEqual(self.code(self.idp.token(nbf=int(time.time()) + 3600)), "not_yet_valid")

    def test_missing_required_claims_rejected(self):
        for claim in ("exp", "iat", "sub"):
            self.assertEqual(self.code(self.idp.token(**{claim: None})), "invalid", claim)

    def test_signature_from_different_key_rejected(self):
        attacker = _rsa()
        forged = jwt.encode({"iss": ISS, "aud": AUD, "sub": "x", "iat": int(time.time()), "exp": int(time.time()) + 60},
                            attacker, algorithm="RS256", headers={"kid": "k1"})
        self.assertEqual(self.code(forged), "bad_signature")

    def test_alg_none_rejected(self):
        header = base64.urlsafe_b64encode(json.dumps({"alg": "none", "kid": "k1"}).encode()).rstrip(b"=").decode()
        payload = base64.urlsafe_b64encode(json.dumps({"iss": ISS, "aud": AUD, "sub": "x"}).encode()).rstrip(b"=").decode()
        self.assertEqual(self.code(f"{header}.{payload}."), "alg_not_allowed")

    def test_hs256_algorithm_confusion_rejected(self):
        # Hand-built forgery: PyJWT refuses to encode HS256 with a PEM key, an attacker would not.
        import hashlib
        import hmac
        public_pem = self.idp.keys["k1"].public_key().public_bytes(
            serialization.Encoding.PEM, serialization.PublicFormat.SubjectPublicKeyInfo)
        now = int(time.time())
        b64 = lambda raw: base64.urlsafe_b64encode(raw).rstrip(b"=").decode()
        signing_input = b64(json.dumps({"alg": "HS256", "typ": "JWT", "kid": "k1"}).encode()) + "." + b64(
            json.dumps({"iss": ISS, "aud": AUD, "sub": "x", "iat": now, "exp": now + 60}).encode())
        signature = b64(hmac.new(public_pem, signing_input.encode(), hashlib.sha256).digest())
        self.assertEqual(self.code(f"{signing_input}.{signature}"), "alg_not_allowed")

    def test_header_key_injection_rejected(self):
        now = int(time.time())
        tok = jwt.encode({"iss": ISS, "aud": AUD, "sub": "x", "iat": now, "exp": now + 60}, self.idp.keys["k1"],
                         algorithm="RS256", headers={"kid": "k1", "jku": "https://evil.invalid/jwks"})
        self.assertEqual(self.code(tok), "header_key_injection")

    def test_overlong_lifetime_rejected(self):
        now = int(time.time())
        self.assertEqual(self.code(self.idp.token(iat=now, exp=now + 86400)), "lifetime_exceeded")

    def test_authorised_party_pinning(self):
        cfg = OidcConfig(issuer=ISS, audience=AUD, required_azp="ikosa-web")
        with self.assertRaises(TokenError) as caught:
            verify_token(self.idp.token(azp="other-client"), cfg, self.resolver)
        self.assertEqual(caught.exception.code, "bad_azp")
        self.assertEqual(verify_token(self.idp.token(azp="ikosa-web"), cfg, self.resolver)["azp"], "ikosa-web")

    def test_garbage_token_rejected(self):
        self.assertEqual(self.code("not-a-jwt"), "malformed")

    def test_config_refuses_symmetric_or_none_algorithms(self):
        for bad in (("HS256",), ("none",), ("RS256", "HS512")):
            with self.assertRaises(ValueError):
                OidcConfig(issuer=ISS, audience=AUD, algorithms=bad)

    def test_es256_supported(self):
        ec_key = ec.generate_private_key(ec.SECP256R1())
        jwk = json.loads(jwt.algorithms.ECAlgorithm.to_jwk(ec_key.public_key()))
        jwk.update({"kid": "ec1", "use": "sig", "alg": "ES256"})
        resolver = JwksKeyResolver("https://idp.test.invalid/jwks", fetch=lambda u, t: {"keys": [jwk]}, clock=lambda: 1.0)
        now = int(time.time())
        tok = jwt.encode({"iss": ISS, "aud": AUD, "sub": "e", "iat": now, "exp": now + 60}, ec_key, algorithm="ES256", headers={"kid": "ec1"})
        self.assertEqual(verify_token(tok, self.cfg, resolver)["sub"], "e")


class JwksRotationTests(unittest.TestCase):
    def setUp(self):
        self.idp = FakeIdp()
        self.clock = [1000.0]
        self.resolver = JwksKeyResolver("https://idp.test.invalid/jwks", fetch=self.idp.fetch, clock=lambda: self.clock[0],
                                        cache_ttl_seconds=300, min_refresh_interval_seconds=30, max_stale_seconds=3600)
        self.cfg = OidcConfig(issuer=ISS, audience=AUD)

    def test_key_rotation_picks_up_new_kid(self):
        verify_token(self.idp.token("k1"), self.cfg, self.resolver)
        self.idp.keys["k2"] = _rsa()
        self.clock[0] += 31  # past min refresh interval
        self.assertEqual(verify_token(self.idp.token("k2"), self.cfg, self.resolver)["sub"], "user-1")

    def test_unknown_kid_refresh_is_rate_limited(self):
        verify_token(self.idp.token("k1"), self.cfg, self.resolver)
        fetches_before = self.idp.fetches
        self.idp.keys["k2"] = _rsa()
        # Immediately after a refresh: unknown kid must NOT trigger another fetch (DoS amplification guard).
        with self.assertRaises(TokenError) as caught:
            verify_token(self.idp.token("k2"), self.cfg, self.resolver)
        self.assertEqual(caught.exception.code, "unknown_key")
        self.assertEqual(self.idp.fetches, fetches_before)

    def test_revoked_old_key_stops_working_after_refresh(self):
        old = self.idp.token("k1")
        verify_token(old, self.cfg, self.resolver)
        self.idp.keys = {"k2": _rsa()}
        self.clock[0] += 400  # TTL expired -> refetch drops k1
        with self.assertRaises(TokenError) as caught:
            verify_token(old, self.cfg, self.resolver)
        self.assertEqual(caught.exception.code, "unknown_key")

    def test_idp_outage_uses_stale_keys_within_bound_then_fails_closed(self):
        tok = self.idp.token("k1")
        verify_token(tok, self.cfg, self.resolver)
        self.idp.fail = True
        self.clock[0] += 400  # stale but within max_stale
        self.assertEqual(verify_token(tok, self.cfg, self.resolver)["sub"], "user-1")
        self.clock[0] += 4000  # beyond max stale
        with self.assertRaises(KeyUnavailable):
            verify_token(tok, self.cfg, self.resolver)

    def test_cold_start_with_idp_down_fails_closed(self):
        self.idp.fail = True
        with self.assertRaises(KeyUnavailable):
            verify_token(self.idp.token("k1"), self.cfg, self.resolver)

    def test_http_jwks_url_refused_by_default_fetcher(self):
        from app.oidc import _default_fetch
        with self.assertRaises(KeyUnavailable):
            _default_fetch("http://idp.test.invalid/jwks", 1.0)


class ClaimMappingTests(unittest.TestCase):
    cfg = OidcConfig(issuer=ISS, audience=AUD)

    def p(self, **claims):
        base = {"sub": "u", "iss": ISS}
        base.update(claims)
        return principal_from_claims(base, self.cfg)

    def test_roles_from_keycloak_realm_and_client_claims(self):
        principal = self.p(realm_access={"roles": ["researcher"]}, resource_access={AUD: {"roles": ["auditor"]}})
        self.assertEqual(principal.roles, frozenset({"researcher", "auditor"}))

    def test_unknown_and_wildcard_roles_discarded(self):
        self.assertEqual(self.p(roles=["superuser", "*", "root", "researcher"]).roles, frozenset({"researcher"}))

    def test_wildcard_scope_grants_nothing(self):
        principal = self.p(scope="* openid")
        self.assertNotIn("*", principal.scopes)
        self.assertEqual(permissions_of(principal), frozenset())

    def test_tenant_and_regions_only_from_claims_and_validated(self):
        principal = self.p(tenant_id="inst-a", regions=["KEN-NAI", "bad region!"])
        self.assertEqual(principal.tenant_id, "inst-a")
        self.assertEqual(principal.regions, frozenset({"KEN-NAI"}))
        self.assertIsNone(self.p(tenant_id="../../etc").tenant_id)

    def test_mfa_detection(self):
        self.assertTrue(self.p(amr=["pwd", "otp"]).mfa)
        self.assertFalse(self.p(amr=["pwd"]).mfa)
        cfg = OidcConfig(issuer=ISS, audience=AUD, mfa_acr_values=("urn:mfa",))
        self.assertTrue(principal_from_claims({"sub": "u", "acr": "urn:mfa"}, cfg).mfa)


def P(roles, **kw):
    return Principal(subject="s", roles=frozenset(roles), **kw)


class AuthorizationPolicyTests(unittest.TestCase):
    def test_missing_roles_denied(self):
        self.assertFalse(authorize(P([]), "public.read").allowed)

    def test_administrator_cannot_read_confidential_community_content(self):
        admin = P(["administrator"], mfa=True)
        for perm in ("community.restricted.read", "community.report.review", "confidential.read"):
            self.assertFalse(authorize(admin, perm).allowed, perm)

    def test_administrator_does_not_gain_content_access_by_classification(self):
        self.assertFalse(authorize(P(["administrator"], mfa=True), "public.read", classification="confidential").allowed)

    def test_restricted_operator_requires_mfa(self):
        self.assertEqual(authorize(P(["restricted_operator"]), "community.restricted.read").reason, "mfa_required")
        self.assertTrue(authorize(P(["restricted_operator"], mfa=True), "community.restricted.read").allowed)

    def test_cross_tenant_access_denied(self):
        reviewer = P(["reviewer"], tenant_id="inst-a", mfa=True)
        self.assertTrue(authorize(reviewer, "community.restricted.read", resource_tenant="inst-a").allowed)
        self.assertEqual(authorize(reviewer, "community.restricted.read", resource_tenant="inst-b").reason, "tenant_mismatch")

    def test_principal_without_tenant_cannot_touch_tenant_resources(self):
        self.assertFalse(authorize(P(["reviewer"], mfa=True), "community.restricted.read", resource_tenant="inst-a").allowed)

    def test_auditor_cross_tenant_only_for_read_only_permissions(self):
        auditor = P(["auditor"], tenant_id="inst-a", mfa=True)
        self.assertTrue(authorize(auditor, "audit.verify", resource_tenant="inst-b").allowed)
        self.assertFalse(authorize(auditor, "community.restricted.read", resource_tenant="inst-b").allowed)

    def test_region_scoped_role_confined_to_token_regions(self):
        rep = P(["community_representative"], tenant_id="t", regions=frozenset({"R1"}))
        self.assertTrue(authorize(rep, "community.report.submit", resource_region="R1").allowed)
        self.assertEqual(authorize(rep, "community.report.submit", resource_region="R2").reason, "region_not_permitted")

    def test_privilege_escalation_via_body_style_inputs_impossible(self):
        # Authorisation takes only the verified Principal; there is no parameter through which a
        # caller-supplied role/tenant could elevate. Unknown permission names also fail closed.
        self.assertFalse(authorize(P(["researcher"]), "admin.configure").allowed)
        self.assertEqual(authorize(P(["researcher"]), "audit.verfiy").reason, "unknown_permission")

    def test_no_known_role_other_than_dev_has_all_permissions(self):
        from app.authz import ALL_PERMISSIONS
        for role in KNOWN_ROLES:
            self.assertNotEqual(permissions_of(P([role])), ALL_PERMISSIONS, role)
        self.assertNotIn(DEV_ROLE, KNOWN_ROLES)  # cannot be claimed from a token

    def test_dev_role_cannot_be_obtained_from_token_claims(self):
        cfg = OidcConfig(issuer=ISS, audience=AUD)
        self.assertEqual(principal_from_claims({"sub": "u", "roles": [DEV_ROLE]}, cfg).roles, frozenset())

    def test_rate_limiter_blocks_then_recovers(self):
        now = [0.0]
        limiter = SlidingWindowRateLimiter(2, 10, clock=lambda: now[0])
        self.assertTrue(limiter.allow("k") and limiter.allow("k"))
        self.assertFalse(limiter.allow("k"))
        self.assertTrue(limiter.allow("other"))
        now[0] = 11
        self.assertTrue(limiter.allow("k"))


if __name__ == "__main__":
    unittest.main()
