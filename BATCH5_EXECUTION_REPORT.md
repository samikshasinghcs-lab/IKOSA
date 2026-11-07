# IKOSA Batch 5 — Extended Execution & Verification Report

**Checkpoint date:** 2026-11-07  
**Source:** Batch 5 foundation checkpoint derived from the supplied Batch 4 ZIP.  
**Status:** Development checkpoint; **NOT READY FOR PRODUCTION**.

## Work included

### Deployment and integration hardening (this extension)

17. Added a local Python API Dockerfile using a non-root runtime user and an HTTP health check.
18. Added a development-only Compose file with loopback port binding and persistent local volume; it explicitly warns that SQLite/single instance is not production architecture.
19. Added a GitHub Actions workflow to install dependencies and run Python tests, TypeScript lint, Vite build and static safety checks on a network-enabled runner. The hosted workflow itself has not yet run.
20. Added a deployment preflight script that reports missing OIDC, LLM, production database, data connector and independent assurance prerequisites without printing secrets.
21. Expanded `.env.example` with explicit OIDC, LLM, CORS, database and connector configuration placeholders.
22. Added mocked LLM provider success and invalid-citation tests to verify request/response handling without claiming a live provider connection.

### Initial Batch 5 foundation

1. Python FastAPI intelligence sidecar.
2. OIDC JWT/JWKS authentication framework and explicit local-development bearer mode.
3. SQLite development persistence for community reports, data-source metadata and audit records.
4. Append-only audit event tables and SHA-256 hash-chain verification.
5. Community report intake, restricted access and authorised review-state transitions.
6. Evidence-bounded OpenAI-compatible LLM adapter, disabled until provider configuration is supplied.
7. Public-classified evidence default; internal-classified evidence rejected unless explicitly enabled after formal review.
8. Conservative financial screening for duplicate invoice identifiers, amount/approval comparisons with matching currency and price-year metadata, and missing delivery references.
9. Scenario endpoint fails closed when no operationally validated model is registered.
10. Shared JSON Schema intelligence envelope and Express-to-Python proxy foundation.

### Additional bounded analytical primitives

11. Threshold-suppressed grouped aggregation using distinct-unit counts and per-unit means. It is **not differential privacy** and does not guarantee anonymity.
12. Transparent Pareto frontier computation with hard feasibility constraints. It does not select or approve interventions; rights, privacy, legal and safety terms cannot be optimised as tradeable objectives.
13. Difference-in-differences contrast calculator that explicitly does not establish causality.
14. Persistent data-source metadata registry that explicitly labels registrations as not verified connectors.
15. Append-only community review history with valid state transitions and audit-chain linkage.
16. Additional safeguards for non-finite numeric inputs and evidence prompt-injection handling.

## Exact verification results

Commands executed from `services/ai_gateway`:

```bash
python -m unittest discover -s tests -v
python -m compileall -q app tests
```

Command executed from repository root:

```bash
python scripts/verify_batch4_safety.py
```

Results:

| Check | Result |
|---|---:|
| Python unit/API tests | **22/22 passed** |
| Python bytecode compilation | **Passed** |
| Batch 4 static safety guardrails | **12/12 passed** |
| Audit-chain integrity and tamper detection | **Passed** |
| Community report review transitions | **Passed** |
| Privacy aggregation threshold suppression | **Passed** |
| Pareto frontier and non-tradeable safeguards | **Passed** |
| Difference-in-differences non-causality declaration | **Passed** |
| Source registry non-operational status declaration | **Passed** |
| ZIP integrity | **Passed** | `ZipFile.testzip()` returned no corrupt entries; required Batch 5 files confirmed in archive |
| npm dependency installation | **Attempted with `npm install --no-audit --no-fund --prefer-offline`; timed out after 180 seconds** |
| TypeScript typecheck (`npm run lint`) | **Attempted; blocked because dependencies are absent (`vite/client` type definition not found)** |
| Vite production build (`npm run build`) | **Attempted; blocked because Vite is not installed (`vite: not found`)** |
| Live OIDC provider | **Not tested; credentials/provider unavailable** |
| Live LLM provider | **Not tested; endpoint/model/API key unavailable** |
| Express-to-Python live proxy | **Not runtime-tested** |
| Deployment preflight | **Authored; not run as a passing deployment check; expected to fail until required external configuration exists** |
| Docker image / Compose runtime | **Not executed; Docker runtime unavailable in this environment** |
| Hosted CI workflow | **Authored; not executed on GitHub Actions** |

## Security, scientific and operational limitations

- A successful mocked LLM test verifies the adapter contract and citation guard, not the availability, security, privacy terms, performance or output quality of any real provider.
- The OIDC verification code is configured for RS256 JWKS validation but has not been tested against a real identity tenant; issuer/audience/JWKS and role mapping must be supplied and reviewed by the deploying institution.
- The new Dockerfile and Compose definition are local development conveniences. They do not provide a production database, TLS ingress, secrets manager, horizontal scaling, network policy, monitoring, backups or disaster recovery.
- A CI workflow has been added, but its execution and results are pending a network-enabled GitHub Actions run.

- SQLite is a local development store, not a multi-region production database. Backups, recovery, retention, migration operations and managed database security remain outstanding.
- The local hash chain detects tested tampering but is not an independently witnessed ledger. A privileged operator can rewrite the database and recompute the chain. External anchoring, trusted timestamps, WORM storage and independent key custody remain outstanding.
- Threshold suppression is not differential privacy and is vulnerable to composition, differencing and auxiliary-data attacks. Disclosure review is still required.
- Pareto analysis operates on caller-supplied values and constraints. It does not validate cost estimates, scientific evidence, legal constraints or implementation feasibility.
- Difference-in-differences output is a numerical contrast only. Parallel-trends assessment, confounder review, uncertainty estimation, study design and independent evaluation are not performed by this calculator.
- Source registry entries are metadata only. No global data connector, licence validation, source authority verification or coverage verification is activated.
- Community review status is an administrative workflow record; it does not itself prove the underlying report or verify scientific claims.
- Reporter identity is not a dedicated database field, but free-text descriptions can still contain identifying information. No complete PII detection/redaction or safeguarding review is implemented.
- LLM processing is disabled until configured. Evidence is public-classified by default; classification labels are caller-supplied and do not replace content inspection, legal basis, privacy impact assessment or provider review.
- No actual global datasets, satellite feeds, federated analytics, secure multiparty computation, differential privacy release engine, institutional procurement/payment integrations or independently verified animal/ecological datasets were connected.
- The 20 existing segment interfaces have not been fully wired to every new Python endpoint.
- No full application end-to-end, load, penetration, backup recovery, accessibility, independent scientific or production deployment testing was performed. The TypeScript/Vite build is specifically blocked by unavailable npm dependencies in this execution environment; it is not considered passed.

## Deployment decision

**NOT READY FOR PRODUCTION.** Use only in a controlled development environment with synthetic or appropriately authorised low-risk test data. Do not submit sensitive personal data, confidential community reports, exact sensitive wildlife locations or restricted financial records to an external model provider without legal, privacy, security and contractual review. Configure production OIDC, managed secrets, a production database, monitoring, backups and incident response before external deployment.


## Follow-on integration pass — 2026-11-07

### Changes made
- Added a PostgreSQL persistence path selected by `IKOSA_DATABASE_URL`; SQLite remains the local development default.
- Added PostgreSQL schema migration DDL with database-level append-only triggers for audit and community-review tables.
- Added `psycopg[binary]` dependency.
- Added `docker-compose.production.yml` as an un-deployed production topology template using PostgreSQL and required OIDC configuration.
- Added a 20-segment shared dependency registry and auditable cross-segment workflow planner. Planner explicitly returns `plan_created_not_executed`; no module execution or impact result is fabricated.
- Added an allowlisted HTTPS retrieval primitive for source endpoints. It requires an operator-configured exact hostname allowlist, rejects credentials in URLs, non-HTTPS, non-public DNS, redirects, and payloads over 2 MB. Returned data is explicitly unvalidated.
- Added tests for the segment registry and connector boundary controls.

### Exact executed checks
From `services/ai_gateway`:
```bash
python -m unittest discover -s tests -v
python -m compileall -q app tests
```
Result: **29/29 Python tests passed**; Python compilation passed; Batch 4 safety checks passed **12/12**.

Frontend dependency attempt:
```bash
npm install --no-audit --no-fund
npm install --offline --no-audit --no-fund
```
The network install timed out. Offline installation failed because the npm cache contains no package metadata. TypeScript and Vite builds therefore remain unverified.

### External prerequisites that cannot be fabricated
- Live LLM: requires the deploying organisation's provider choice, endpoint/model and secret API credential.
- Live identity: requires an organisation-controlled OIDC issuer, audience, JWKS endpoint and role-claim mapping.
- Authorised global sources: require source-specific data-owner permissions, licences, endpoints, credentials where applicable, parsers and validation protocols. The generic fetch endpoint is not a global integration.
- PostgreSQL runtime: requires an accessible managed PostgreSQL service and credentials; live integration and migration/restore tests were not run.
- Scientific validation: requires independent domain experts and authorised observations.
- Security validation: requires independent penetration testing, operational key management, network controls, monitoring, backups and incident response.

**Production readiness: NOT READY.** This pass provides additional integration foundations, not an operational global deployment.


### Deployment preflight (executed)
`python scripts/preflight.py` returned exit code 2 as expected:
- 3/12 checks satisfied.
- 9 blocking prerequisites remain: OIDC issuer/audience/JWKS, LLM endpoint/model, managed PostgreSQL URL, source-specific global connectors, independent scientific validation and independent security assessment.
- LLM credential is a warning in the current preflight because secrets must be provisioned by the operator.

### Frontend dependency/build status
`npm install --no-audit --no-fund` timed out in this environment. `npm install --offline --no-audit --no-fund` failed because the local npm cache has no cached registry entries. Therefore `npm run lint` and `npm run build` were not completed and are not reported as passing.

## Batch 5 engineering hardening follow-up — 2026-11-07

### Changes made in this pass
- Standardised the frontend package manager on Bun 1.2.15, matching the committed `bun.lock`; corrected the lockfile workspace name to `ikosa-platform` and updated CI to use frozen-lockfile installation before TypeScript and Vite builds.
- Added a root multi-stage Bun Dockerfile that runs `bun run lint` and `bun run build` during image construction, then serves the production `dist/` bundle through the Express server.
- Added the frontend/API app service to the production Compose template and documented TLS ingress and secret requirements.
- Corrected the PostgreSQL migration boundary: application runtime connections no longer execute DDL. Added a separate one-shot migration command using a migration-owner DSN and grants for a restricted `ikosa_app` runtime role.
- Added PostgreSQL init script to create the restricted runtime role and updated production Compose to run migrations before starting the Python gateway.
- Changed seeded data-source statuses from `connected_test` to `staged`; they are fixture metadata, not live connections.
- Removed a fabricated source-connection success response and random latency. The endpoint now returns HTTP 501 until a source-specific authorised connector is actually implemented.
- Added `FRONTEND_BUILD_AND_DEPLOYMENT.md` with reproducible local/CI commands and external deployment prerequisites.

### Exact executed checks in this pass
- `python -m unittest discover -s tests -v` from `services/ai_gateway`: **29/29 passed**.
- `python -m compileall -q services/ai_gateway/app services/ai_gateway/tests`: **passed**.
- `python scripts/verify_batch4_safety.py`: **12/12 passed**.
- `package.json` and the shared JSON Schema parse successfully.
- GitHub Actions workflow YAML and production Compose YAML parse successfully.
- Bun lock workspace identity matches `package.json` by direct inspection.

### Checks not completed
- `npm install --no-audit --no-fund --prefer-online` was attempted and timed out after 180 seconds. This environment has no Bun executable and no usable npm cache.
- Global `tsc --noEmit` was attempted and stopped at `TS2688: Cannot find type definition file for 'vite/client'` because dependencies are not installed. No TypeScript pass is claimed.
- Vite production build was not run because Vite is not installed.
- Docker is not installed in this execution environment; Docker image builds, Compose startup, PostgreSQL migrations against a live server, and database restore/failover tests were not run.
- No LLM provider credential, OIDC tenant, authorised source agreements or external expert engagement was supplied. Live LLM, live OIDC, live source integrations, independent scientific validation and independent security assessment remain uncompleted.

### Release status
**NOT READY FOR PRODUCTION.** The source tree now contains a deterministic Bun CI/build path and a safer PostgreSQL migration/runtime-role split, but these configurations still require execution on a network-enabled CI runner and a controlled deployment environment. The 20-segment orchestration endpoint remains a dependency planner, not an executor for all 20 analytical engines.
