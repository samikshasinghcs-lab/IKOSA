# IKOSA deployment and integration status

## What is now included

- Python FastAPI sidecar and dependency manifest.
- OIDC/JWKS verification path that fails closed when issuer, audience or JWKS settings are absent.
- OpenAI-compatible LLM gateway that fails closed when endpoint/model configuration is absent, rejects personal data and blocks internal evidence by default.
- SQLite development persistence, schema creation and append-only hash-chained audit events.
- Metadata-only global source registry; it deliberately does not claim live connectors or validated coverage.
- Local development Dockerfile/Compose service for the Python sidecar.
- CI workflow to install dependencies, run Python tests, TypeScript lint/build, and static safety checks on a network-enabled runner.
- Deployment preflight script that lists missing operational prerequisites without printing secrets.

## What cannot be activated from this repository alone

1. LLM provider: requires an operator-selected provider, endpoint, model, API credential, contract/DPA review, retention review and network access.
2. Identity provider: requires a tenant/issuer, audience, JWKS endpoint, client/application configuration, role mapping and security review.
3. Global datasets: require source selection, lawful licences, credentials where applicable, approved geographic/temporal coverage, connector implementation, ingestion QA and source-owner terms.
4. Institutional integrations: require counterparties, API specifications, credentials, data-sharing agreements, sandbox access and operational approvals.
5. Production database: current SQLite adapter is for development/single-instance use. Production requires a managed database adapter, migrations, backup/restore tests, HA and access controls.
6. Independent scientific/security validation: requires external qualified reviewers and representative authorised data; cannot be self-certified by code or unit tests.

## Local development

1. Copy `.env.example` to `.env` and keep credentials out of version control.
2. Install Python dependencies: `python -m pip install -r services/ai_gateway/requirements.txt`.
3. Run API: `cd services/ai_gateway && uvicorn app.main:app --host 127.0.0.1 --port 8000`.
4. Run tests: `cd services/ai_gateway && python -m unittest discover -s tests -v`.
5. Install frontend dependencies in a network-enabled environment: `npm install --no-audit --no-fund`.
6. Run frontend checks: `npm run lint && npm run build`.
7. Run static safety checks: `python scripts/verify_batch4_safety.py`.
8. Run deployment preflight: `python scripts/preflight.py` (expected to fail until deployment prerequisites are supplied).

`docker-compose.dev.yml` is explicitly for local development and must not be treated as a production deployment.


## Latest follow-on pass — 2026-11-07

- PostgreSQL adapter and schema path added; live PostgreSQL migration/restore not run.
- 20-segment dependency registry and auditable workflow-plan endpoint added. The planner does not execute all segment engines.
- Allowlisted HTTPS retrieval endpoint added; payloads remain unvalidated and source-specific connectors are not configured.
- Python verification: 29/29 unit/API tests passed; compilation passed.
- Static Batch 4 safety checks: 12/12 passed.
- Frontend install/build remains blocked: npm network install timed out and offline cache is empty.
- Live LLM/OIDC and independent security/scientific assurance remain dependent on operator credentials, authorised sources and external reviewers.

**Current readiness: NOT READY FOR PRODUCTION.**

Latest deployment preflight executed: **3/12 checks satisfied; 9 blockers remain**. The frontend package registry was unreachable from this execution environment; npm offline cache was empty. TypeScript/Vite build is still unverified.
