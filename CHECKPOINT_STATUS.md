# IKOSA — in-progress engineering checkpoint #3 (NOT production ready, NOT complete)

## Verified by execution here (no network, no Bun/Docker/PostgreSQL, no pydantic/fastapi/httpx/psycopg)
- 136 tests run, 135 passed, 1 skipped (needs PostgreSQL), 0 failed:
  test_identity_authz (38), test_llm_core (37), test_connectors_ingestion (46 + 1 skipped),
  test_access_wiring (14, NEW).
- scripts/verify_batch4_safety.py 12/12; compileall OK; scripts/scan_secrets.py 0 findings.
- server.ts parses (TypeScript syntax check only; NOT type-checked or built).
- docker-compose.production.yml parses as YAML (NOT started).

## Changed since checkpoint #2
- WIRED: services/ai_gateway/app/security.py now delegates to app/access.py -> oidc.py + authz.py.
  All 12 protected routes in main.py use permission checks (require_permission) instead of role lists.
- FIXED: wildcard-scope bypass. Previously any principal whose scopes contained "*" skipped every role
  check; a token carrying scope "*" would have passed. Wildcard scope now carries no authority.
- FIXED: "administrator" removed from confidential routes (restricted community reports, report review).
  Administrator holds system-management permissions only. Confidential permissions require MFA evidence.
- BEHAVIOUR CHANGE (least privilege): "auditor" can no longer call privacy aggregation; "researcher"
  and others are limited to the permissions in authz.ROLE_PERMISSIONS. Review that table against real roles.
- FIXED: removed unauthenticated /download and /api/v1/download/* routes in server.ts that served
  source archives, and deleted the checkpoint zips and a pasted prompt file from public/. *.zip is now
  git/docker-ignored.
- FIXED: compose network. `ikosa_private` is `internal: true` (no egress, no published ports), which
  would have blocked the app port and ai-gateway reaching the IdP JWKS and data sources. app and
  ai-gateway now also join `ikosa_edge`; postgres/migrate stay database-only. Egress must still be
  restricted by firewall/allow-list.

## Still NOT run / unverified
- HTTP-level behaviour of the FastAPI routes (no FastAPI installed here; the new tests cover the
  decision logic and a static route contract, not live requests). CI must exercise them.
- Bun install, tsc type-check, Vite build; PostgreSQL migrations and backup/restore drill;
  Docker/Compose; the 29 historical FastAPI-dependent tests.
- None of the GitHub workflows (ikosa-ci, live-data-pull, regenerate-bun-lock) has been run.
- Any live OIDC, LLM or World Bank retrieval (World Bank licence review PENDING).

## Still NOT done
- Workflow executor + segment adapters, Express hardening, API auth on the Express layer.
- IMPLEMENTATION_REGISTER, API_DOCUMENTATION and other registers not yet updated for the above.
