# IKOSA Implementation Register — Batch 5 checkpoint

Status meanings are deliberately distinct: NOT STARTED, IN DEVELOPMENT, IMPLEMENTED, TESTED, OPERATIONAL, INDEPENDENTLY VALIDATED. A source file existing does not mean a capability is operational.

| Segment / capability | Feature | Implementation status | Test status | Operational verification | Data sources / dependencies | Limitations / outstanding work |
|---|---|---|---|---|---|---|
| 01–15 | Existing Batch 1–3 foundation | IN DEVELOPMENT (inherited checkpoint) | NOT VERIFIED in this batch | NOT VERIFIED | Existing repository modules and fixtures | No complete fresh audit or end-to-end verification in Batch 5 |
| 16 | Scenario Intelligence | IMPLEMENTED (catalogue/API guardrails inherited) | NOT VERIFIED end-to-end | NOT OPERATIONAL | Existing graph/predictive contracts | Python scenario endpoint deliberately returns no-model status; validated model registry and calibration absent |
| 17 | Intervention Intelligence | IN DEVELOPMENT | NOT VERIFIED end-to-end | NOT OPERATIONAL | Existing intervention types and benchmark fixtures | Optimisation solver, real cost inputs, institutional approvals and validated constraints absent |
| 18 | Animal Life Intelligence | IN DEVELOPMENT | NOT VERIFIED end-to-end | NOT OPERATIONAL | Existing benchmark fixtures | Authoritative species data, welfare protocols, sensitive location controls and expert validation needed |
| 19 | Earth Regeneration Intelligence | IN DEVELOPMENT | NOT VERIFIED end-to-end | NOT OPERATIONAL | Existing benchmark fixtures | Satellite/field datasets, longitudinal monitoring and independent ecological verification needed |
| 20 | Accountability & Impact | IN DEVELOPMENT | PARTIAL unit tests for new audit/finance primitives | NOT OPERATIONAL | SQLite local store; caller-supplied evidence metadata | No external ledger anchoring, financial integrations, formal verification or production DB |
| Cross-cutting | Python FastAPI intelligence sidecar | IMPLEMENTED | TESTED (unit tests; execution evidence in report) | NOT PRODUCTION OPERATIONAL | FastAPI, httpx, PyJWT | Requires external identity provider and model provider configuration |
| Cross-cutting | OIDC JWT/JWKS authentication | IMPLEMENTED | NOT independently validated against a live IdP | NOT OPERATIONAL until configured | Issuer, audience, JWKS URL | Tenant lifecycle, role provisioning, key rotation and security assessment remain |
| Cross-cutting | SQLite persistence + initial schema migration | IMPLEMENTED | TESTED (schema/audit unit tests) | DEVELOPMENT ONLY | Local SQLite | Not a multi-region/production database; backup, restore, retention and migration tooling needed |
| Cross-cutting | Append-only hash-chained audit events | IMPLEMENTED | TESTED (valid chain, trigger protection, tamper detection) | DEVELOPMENT ONLY | SHA-256 + SQLite triggers | Privileged database operator can rewrite; no external timestamp/anchor/WORM custody |
| Cross-cutting | Evidence-bounded Python LLM gateway | IMPLEMENTED | TESTED with mocked provider success and invalid-citation rejection; live provider not tested | CONFIGURED-OFF by default | OpenAI-compatible endpoint; supplied evidence | LLM can misinterpret evidence; model/provider evaluation, privacy review and human review required |
| Cross-cutting | Financial anomaly screening | IMPLEMENTED | TESTED (unit tests) | DEVELOPMENT ONLY | Submitted financial records | Requires matching currency and price-year before amount comparison; rules only; no source integrations; flags are not proof of wrongdoing |
| Cross-cutting | Shared intelligence envelope | IMPLEMENTED | Schema added; validation pipeline integration pending | NOT OPERATIONAL as platform-wide contract | JSON Schema 2020-12 | Existing segment contracts still need migration and compatibility tests |
| Cross-cutting | Threshold-suppressed aggregation | IMPLEMENTED | TESTED (unit/API) | DEVELOPMENT ONLY | Caller-supplied rows and distinct-unit key | Not differential privacy; disclosure review and re-identification threat assessment required |
| Cross-cutting | Pareto intervention comparison | IMPLEMENTED | TESTED (unit/API) | DEVELOPMENT ONLY | Caller-supplied options, objectives and hard constraints | No validated estimates or approval workflow; rights/privacy/legal/safety cannot be tradeable objectives |
| Cross-cutting | Impact difference-in-differences contrast | IMPLEMENTED | TESTED (unit/API) | DEVELOPMENT ONLY | Caller-supplied treatment/comparison measurements | Numerical contrast only; causality, uncertainty and assumptions need independent evaluation |
| Cross-cutting | Data-source metadata registry | IMPLEMENTED | TESTED (unit/API) | NOT OPERATIONAL as connector | Caller-supplied metadata | Registration does not verify source authority, licence, coverage or retrieval connector |
| Cross-cutting | Community review-state workflow | IMPLEMENTED | TESTED (unit/API) | DEVELOPMENT ONLY | SQLite report and review records | Administrative status does not establish scientific verification; no PII detection or safeguarding suite |
| Cross-cutting | Express-to-Python proxy | IMPLEMENTED | NOT runtime-tested in this environment | NOT VERIFIED | `IKOSA_PYTHON_API_URL` | Requires both services running; frontend workflow not yet wired |
| Cross-cutting | Global data integrations | NOT STARTED (operational integrations) | NOT STARTED | NOT OPERATIONAL | Authorised/licensed sources required | No global coverage claim |
| Cross-cutting | Differential privacy / federated analytics / MPC | NOT STARTED | NOT STARTED | NOT OPERATIONAL | Privacy engineering and partner infrastructure | Requires threat model and independent privacy review |
| Cross-cutting | Community SMS/offline/local language | NOT STARTED | NOT STARTED | NOT OPERATIONAL | Regional telecom/community partners | No live integrations |
| Cross-cutting | Local Python container and development Compose | IMPLEMENTED | Configuration reviewed; Docker runtime not available for execution | DEVELOPMENT ONLY | Dockerfile + docker-compose.dev.yml | SQLite single-instance only; not a production deployment |
| Cross-cutting | CI verification workflow | IMPLEMENTED | Workflow authored; hosted runner not executed in this environment | NOT OPERATIONAL until CI run | GitHub Actions | Frontend lint/build will run on network-enabled runner; no passing CI claim yet |
| Cross-cutting | Deployment preflight | IMPLEMENTED | Script syntax checked; expected to report missing deployment prerequisites | NOT PRODUCTION OPERATIONAL | Environment configuration | Fails closed while identity, LLM, production DB, datasets and independent assurance are absent |
| Cross-cutting | Production deployment and security assurance | IN DEVELOPMENT | NOT STARTED | NOT OPERATIONAL | Hosting, secrets, monitoring, backup and incident response | Requires load, penetration, recovery and accessibility tests |

## Batch 5 execution evidence

See `BATCH5_EXECUTION_REPORT.md` for the updated 22/22 Python test and 12/12 static guardrail results. Do not interpret `IMPLEMENTED` as `OPERATIONAL` or `INDEPENDENTLY VALIDATED`.

**Batch 5 overall: Not production-verified.** No capability in this register is marked independently validated.


## Batch 5 follow-on — integration architecture pass (2026-11-07)

| Feature | Status | Evidence / limitation |
|---|---|---|
| PostgreSQL persistence adapter | IN DEVELOPMENT | `IKOSA_DATABASE_URL` selects psycopg/PostgreSQL; SQLite remains local fallback. PostgreSQL DDL/adapter not exercised against a live server. |
| PostgreSQL append-only triggers | IN DEVELOPMENT | Migration defines database triggers for audit/review mutation rejection; live DB verification pending. |
| Production Compose topology | IN DEVELOPMENT | `docker-compose.production.yml` defines private PostgreSQL + OIDC-configured gateway topology; not deployed. |
| 20-segment dependency registry | IMPLEMENTED | `/v1/orchestration/segments`; registry tests cover IDs 1–20. |
| Cross-segment workflow planner | IMPLEMENTED | `/v1/orchestration/workflow` records an auditable plan; execution adapters and outputs are not implemented. |
| Allowlisted HTTPS source fetch | IMPLEMENTED | `/v1/connectors/fetch` enforces exact host allowlist, HTTPS, public DNS, no redirects and 2 MB cap. Retrieved payloads remain unvalidated. |
| Source-specific global connectors | NOT STARTED | Requires named source, licensing, endpoint contracts, credentials/agreements and data-owner authorisation. |
| Live LLM provider | IN DEVELOPMENT | OpenAI-compatible adapter and mocked tests exist; no provider credential supplied and no live request tested. |
| Live identity provider | IN DEVELOPMENT | OIDC/JWKS validation configured by environment; no issuer/tenant credentials supplied and no live token validation performed. |
| Frontend dependency installation/build | NOT STARTED | `npm install` timed out; offline install failed because npm cache is empty. No TypeScript or Vite build result. |
| Scientific validation | NOT STARTED | Requires independent domain experts, source datasets and documented validation protocol. |
| Independent security assessment | NOT STARTED | Requires external threat review and penetration testing. |

Statuses reflect repository evidence, not production certification.

## Batch 5 engineering hardening follow-up — 2026-11-07

| Feature | Implementation status | Test status | Operational verification | Limitations |
|---|---|---|---|---|
| Frontend package-manager alignment | IMPLEMENTED | Manifest/lock workspace identity inspected; frozen install not run | NOT VERIFIED | Bun unavailable in this execution environment; hosted CI must run frozen install, TypeScript and Vite build |
| Frontend production Dockerfile | IMPLEMENTED | Dockerfile syntax not executed by Docker | NOT VERIFIED | Docker unavailable; image build and runtime smoke test pending |
| Production Compose app topology | IMPLEMENTED | YAML syntax parsed | NOT VERIFIED | Compose startup, TLS ingress and reverse-proxy integration not run |
| PostgreSQL migration separation | IMPLEMENTED | Python compilation passed; live DB migration not run | NOT VERIFIED | Requires psycopg runtime and PostgreSQL service; migration/restore tests pending |
| Restricted PostgreSQL runtime role | IMPLEMENTED | Init/migration scripts syntax-reviewed; live role permissions not tested | NOT VERIFIED | Validate least privilege and trigger enforcement against live PostgreSQL before deployment |
| Source registry seeded status | IMPLEMENTED | Static inspection | DEVELOPMENT ONLY | Seeded records now staged, not presented as connected test sources |
| Source connection test endpoint | IMPLEMENTED | Static inspection | NOT OPERATIONAL | Returns 501 until source-specific authorised connector exists; no fake ping or latency |
| Python tests and safety checks | TESTED | 29/29 unit/API tests; 12/12 safety checks | DEVELOPMENT ONLY | Does not establish live integrations, independent validation or production readiness |
| Live LLM provider | IN DEVELOPMENT | Mocked provider contract tests only | NOT OPERATIONAL | Provider, model, credentials, data-processing review and live tests required |
| Live OIDC identity provider | IN DEVELOPMENT | JWT/JWKS code not tested against live tenant | NOT OPERATIONAL | Issuer, audience, JWKS, roles/scopes and tenant security configuration required |
| Global authorised datasets | IN DEVELOPMENT | Generic connector boundary tests only | NOT OPERATIONAL | Source-specific licences, owner permissions, parser, validation and lineage required |
| Scientific validation | NOT STARTED | NOT STARTED | NOT OPERATIONAL | Independent subject-matter reviewers and documented benchmark studies required |
| Independent security assessment | NOT STARTED | NOT STARTED | NOT OPERATIONAL | External penetration test, architecture review and remediation evidence required |
