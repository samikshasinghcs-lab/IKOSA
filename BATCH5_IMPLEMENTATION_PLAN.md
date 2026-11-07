# IKOSA Batch 5 — Intelligence & Integration Infrastructure

## Scope of this checkpoint

Batch 5 adds a Python FastAPI sidecar and the first operational foundations for a unified platform. It is an incremental integration layer; it does not claim that all 20 capabilities or global data integrations are production operational.

## Implemented in this checkpoint

| Workstream | Implementation | Evidence / boundary |
|---|---|---|
| Python intelligence service | FastAPI service with OpenAPI | `services/ai_gateway/app/main.py`; run on port 8000 |
| Authentication | OIDC JWT/JWKS validation; explicit development-token mode | Protected routes fail closed if OIDC is not configured |
| Shared contracts | JSON Schema intelligence envelope | `contracts/intelligence-envelope.schema.json` |
| Persistence | SQLite schema migration for community reports and audit events | Local persistence; SQLite is a development foundation, not a globally distributed production database |
| Audit integrity | Append-only SQL triggers and SHA-256 hash chain | Detects accidental/offline tampering; not independently anchored or resistant to a privileged database rewrite |
| Privacy | Reporter identity not stored; reporter reference is not accepted or stored; public listing is opt-in status only | No formal privacy impact assessment or jurisdiction-specific rights workflow yet |
| Python LLM gateway | OpenAI-compatible chat-completions adapter with evidence-only prompt and citation-ID allowlist | Disabled until provider endpoint/model configured; human review remains required |
| Financial screening | Deterministic duplicate invoice, approval variance and missing-delivery-reference flags | Screening leads only; not fraud detection or proof of misconduct |
| Scenario endpoint | Explicit insufficient-operational-model response | No numeric outputs are fabricated |
| Automated tests | Standard-library `unittest` coverage for audit chain, tampering, finance flags and evidence schema | Run using command below |
| Node integration | Express proxy route for grounded-answer and capability discovery | Python service must be separately running |

## Start locally

### Python sidecar

```bash
cd services/ai_gateway
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# Configure OIDC values, or use explicit development mode only on a local machine.
uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload
```

### Development-only authentication

For local tests only, set `IKOSA_AUTH_MODE=development` and `IKOSA_DEV_BEARER_TOKEN` to a long random secret. Never use this mode in production. Production must use a properly configured OIDC issuer, audience and JWKS URL.

### Tests

```bash
cd services/ai_gateway
python -m unittest discover -s tests -v
```

### Existing React/Express application

```bash
npm install
IKOSA_PYTHON_API_URL=http://127.0.0.1:8000 npm run dev
```

The existing React/Express server remains the primary web application. The Python sidecar is a separate service.

## API routes

- `GET /health`
- `GET /v1/capabilities`
- `POST /v1/ai/grounded-answer` — authenticated, evidence required, provider required
- `POST /v1/community/reports` — authenticated; report enters `received_unverified`
- `GET /v1/community/reports/public` — only records explicitly marked public by a future review workflow
- `GET /v1/community/reports/restricted` — reviewer/caseworker/administrator role
- `POST /v1/scenarios/execute` — currently returns an explicit no-model/insufficient operational model result
- `POST /v1/finance/screen` — auditor/financial reviewer/administrator role
- `GET /v1/audit/verify` — auditor/administrator role
- `POST /v1/audit/events` — auditor/administrator role

Interactive OpenAPI docs are available at `/docs` when the service is running.

## Required environment variables

See `services/ai_gateway/.env.example` and root `.env.example`. Secrets must be stored in a secret manager, not committed.

## Not implemented / not independently verified

1. Production-grade multi-tenant database, migrations framework, backup/restore and disaster recovery.
2. Federated data access, federated learning, differential privacy, secure multiparty computation and privacy-preserving release controls.
3. Real global source connectors, licences, data-sharing agreements, geospatial coverage validation and ingestion operations.
4. Production model registry, model validation, scenario calibration, sensitivity analysis and reproducibility registry.
5. Operational intervention optimisation/Pareto solver with domain-validated constraints.
6. External identity-provider configuration, institutional tenant provisioning, role administration, key rotation and security review.
7. Encrypted sensitive fields, managed key service, formal retention/deletion workflows, consent evidence governance and jurisdictional compliance mapping.
8. Community moderation, safeguarding, case assignment, notification integrations, offline sync, SMS and local-language support.
9. External procurement/payment integrations, independent auditor attestation and externally anchored append-only audit ledger.
10. Production animal, biodiversity, ecological restoration and impact data partnerships/validation.
11. Frontend screens for all new sidecar workflows and end-to-end role-based user journeys.
12. Deployment, load, penetration, backup recovery and accessibility testing.

## Security and operational cautions

- Do not send special-category personal data or precise sensitive wildlife locations to the LLM gateway.
- Evidence excerpts must be reviewed for lawful disclosure before being supplied to a model provider. Request labels are caller assertions, not automated PII detection.
- A model response is decision support, not a scientific finding or decision.
- Financial flags are not accusations.
- Community reports remain unverified until an authorised process changes their status.
- SQLite append-only triggers are not a substitute for an externally witnessed ledger, WORM storage or independent audit controls.
- This checkpoint is for controlled development/testing only and is **not production-ready**.

## Incremental hardening added after the first Batch 5 checkpoint

- Added persistent data-source metadata registry with explicit non-operational connector status.
- Added threshold-suppressed aggregate analysis using distinct-unit counts. It is explicitly not differential privacy and is not a guarantee against re-identification.
- Added a transparent Pareto frontier calculator with hard feasibility constraints and safeguards preventing rights/privacy/legal/safety terms from being used as tradeable objectives.
- Added a difference-in-differences contrast calculator that never labels its numeric contrast as established causality.
- Added authorised community report review transitions with append-only review records and audit-chain events.
- Restricted LLM evidence to public-classified records by default; internal evidence requires explicit configuration after formal review.
- Financial amount-versus-approval screening now requires matching currency and price-year metadata before comparing values.

These are bounded analytical primitives, not live global integrations, production privacy guarantees, fully validated intervention recommendations or independent impact evaluations.
