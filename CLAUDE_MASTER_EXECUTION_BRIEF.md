# IKOSA — Master Engineering Handoff for Claude

**Project:** IKOSA — Symphony of Life and Earth  
**Source checkpoint:** `ikosa-batch5-engineering-hardening.zip`  
**Purpose:** Continue the existing repository, finish what can be completed in code, and clearly identify every external dependency.  
**Release status at handoff:** DEVELOPMENT CHECKPOINT — NOT PRODUCTION READY.

## 0. Instructions to Claude — read before changing anything

You are the implementation engineer for an existing codebase, not a greenfield architect.

1. Inspect the complete repository before editing. Read `BATCH4_AUDIT_REPORT.md`, `BATCH5_EXECUTION_REPORT.md`, `IMPLEMENTATION_REGISTER.md`, `DEPLOYMENT_AND_INTEGRATION_STATUS.md`, `API_DOCUMENTATION.md`, `FRONTEND_BUILD_AND_DEPLOYMENT.md`, and `BATCH5_POSTGRES_AND_CONNECTOR_SETUP.md`.
2. Preserve all existing working functionality and all 20 segment interfaces. Do not replace real code with mocks, demo data, static success responses, or invented integrations.
3. Do not claim a command, test, integration, build, migration, deployment, security assessment, or scientific validation passed unless you actually executed it and captured its result.
4. Work in small, reversible changes. Maintain a change log and update `IMPLEMENTATION_REGISTER.md` for every meaningful change.
5. Never put credentials, tokens, private keys, real personal data, confidential community reports, restricted financial data, or sensitive wildlife coordinates in source control, logs, prompts, fixtures, or generated reports.
6. Do not ask the user to run local commands: the user has no PC and works from an Android phone. Prefer cloud CI and browser-based/cloud-hosted workflows. Provide copy-paste GitHub Actions/Codespaces instructions only where user action is unavoidable.
7. If network, package registry, Docker, database, provider credentials, source-owner permissions, or external reviewers are unavailable, implement the safe code/configuration path, add tests that can run locally, and report the exact remaining blocker. Do not simulate a live integration.
8. Do not silently alter the architecture or introduce unnecessary microservices, databases, frameworks, or dependencies. Explain any unavoidable migration before performing it.

## 1. Existing repository facts

The supplied checkpoint contains:

- React 19 + TypeScript + Vite frontend.
- Express/TypeScript application server (`server.ts`).
- Python FastAPI AI gateway under `services/ai_gateway/`.
- Segment interfaces for Segments 01–20 under `src/components/`.
- Existing data/validation/provenance/knowledge-graph/predictive services under `src/services/`.
- Python modules for configuration, connectors, database, finance, impact, LLM, migration, optimisation, privacy, source registry, security and schemas.
- Shared intelligence JSON Schema under `contracts/`.
- PostgreSQL migration/deployment scaffolding and Docker Compose templates.
- GitHub Actions workflow under `.github/workflows/`.
- `package.json` declares `packageManager: bun@1.2.15` and the repository includes `bun.lock`.

Known verified baseline from the previous engineering pass:

- Python tests: 29/29 passed in the recorded pass.
- Python compilation: passed in the recorded pass.
- Batch 4 static safety checks: 12/12 passed in the recorded pass.
- Package manifest, JSON Schema, workflow YAML and Compose YAML parsed successfully in the recorded pass.
- These results are historical checkpoint results. Re-run them against the exact current tree before relying on them.

Known unresolved items:

- Bun was unavailable in the previous execution environment; npm install timed out and offline cache was empty.
- TypeScript typecheck and Vite production build have not passed.
- Docker/Compose runtime and live PostgreSQL migrations have not been run.
- Live LLM and OIDC providers are not configured.
- The source registry is metadata, not a set of verified live global connectors.
- The 20-segment orchestration API is a dependency/workflow planner, not an executor of all 20 engines.
- No independent scientific validation or independent security assessment has occurred.

## 2. Non-negotiable product principles

IKOSA is one interconnected global public-interest intelligence and coordination infrastructure, not a collection of disconnected dashboards.

It supports all continents, countries and territories, administrative structures, environmental regions, watersheds, marine ecosystems, habitats, institutions and communities to the extent that authorised, licensed, validated data exists. Never claim universal coverage or infer missing local observations from national averages.

The 14 logical capabilities are:

1. Global Data Intelligence
2. Geographic Intelligence
3. Nine Pillar Intelligence (Water, Food, Energy, Health, Climate, Habitat, Circular, Employment, Education)
4. Interdependency Intelligence
5. Predictive Intelligence
6. Scenario Intelligence
7. Intervention Intelligence
8. Privacy & Data Governance
9. Community Intelligence
10. Financial Accountability
11. Integrity & Oversight
12. Animal Life Intelligence
13. Earth Regeneration Intelligence
14. Impact Intelligence

The five-dimensional intervention impact framework must preserve separate evidence for:

- Human wellbeing
- Animal wellbeing
- Planetary wellbeing
- Financial integrity
- Rights and accountability

Do not collapse these into one opaque score. Show trade-offs. Rights, privacy, legality and safety are hard constraints, never optimisable tradeable objectives.

## 3. Immediate engineering objective: get a reproducible cloud build

The user has no PC. The primary route must be GitHub Actions (or an equivalent cloud runner) and optionally GitHub Codespaces in a mobile browser. Do not make local desktop setup a prerequisite.

### Required work

1. Inspect `package.json`, `bun.lock`, `vite.config.ts`, `tsconfig.json`, `src/`, and `.github/workflows/ikosa-ci.yml`.
2. Verify that the lockfile is genuinely compatible with Bun 1.2.15 and package manifest. Do not merely edit lockfile metadata by hand. Regenerate it using the correct Bun version in a network-enabled runner.
3. Use one package manager consistently. Keep Bun if the lockfile validates; otherwise make a deliberate, documented migration to npm and commit the matching lockfile. Do not maintain competing lockfiles.
4. In GitHub Actions use pinned/runtime versions, cache dependencies safely, install frozen/immutable, then run:
   - Python dependency installation
   - Python unit tests
   - Python compilation
   - static safety checks
   - `bun run lint` (or equivalent)
   - `bun run build`
   - frontend tests if present
   - dependency and secret scanning
5. Fix every real TypeScript and Vite error. Do not weaken `tsconfig` or disable type checking to manufacture a pass. Do not remove components to get a green build.
6. Publish build artifacts and test reports from CI. Use branch protection/release approval before deployment.
7. Add a short mobile-friendly guide: where to view CI status and download build artifacts from GitHub mobile/browser.

**Acceptance:** A clean cloud runner performs frozen dependency installation, TypeScript typecheck and Vite production build successfully from the committed source. Provide the CI run URL or exact logs if available. If CI cannot be triggered from this environment, clearly mark it pending for the repository owner.

## 4. Production database and migrations

Target PostgreSQL with PostGIS where geographic geometry is required. SQLite may remain only as an explicitly labelled local/test adapter; it must not be the production default.

### Required work

1. Audit every persistence model and query in `services/ai_gateway/app/` and any TypeScript persistence usage.
2. Define migrations for all required entities, constraints, indexes and relationships. Include tenant/organisation boundaries if the product supports multi-institution use.
3. Separate migration-owner credentials from restricted runtime credentials. Application runtime must never execute DDL.
4. Use transaction-safe migrations, connection pooling, timeouts, parameterised queries and least privilege.
5. Add PostGIS only where actually used; do not claim spatial intelligence merely because the extension is installed.
6. Add migration tests against an actual PostgreSQL service in CI (for example a disposable PostgreSQL service container), not only mocked adapter tests.
7. Add backup, restore, retention, point-in-time recovery and disaster-recovery runbooks. Test restore in CI or a controlled environment where feasible.
8. Enforce audit-table immutability at database level where possible. Explain limitations: a database superuser can still rewrite data. Add independent external anchoring/WORM or signing only if correctly designed and operated; do not call a local hash chain an immutable ledger.
9. Provide a migration plan from any existing SQLite data, with schema mapping, dry-run, validation, reconciliation and rollback. Do not migrate real sensitive data without approval.

**Acceptance:** PostgreSQL service starts in CI, migrations apply from an empty database and from the previous schema, CRUD/transaction/integrity tests pass, and backup restore is demonstrated. No live production deployment is claimed without an operator-provided managed database and secrets.

## 5. Actual LLM provider integration

Keep the LLM as an optional reasoning/explanation service. Deterministic scientific calculations, validated predictive models, scenario simulations and financial calculations must remain separate from LLM-generated text.

### Required work

1. Audit `services/ai_gateway/app/llm.py`, config, routes and tests.
2. Implement a provider adapter with explicit timeouts, retries with bounded backoff, rate limits, token budgets, structured output validation and safe error handling.
3. Support a provider-agnostic interface; do not hardcode one vendor into domain logic.
4. Add retrieval only from authorised, classified, provenance-bearing evidence. Every cited source must exist in the retrieved evidence set; citation validity must be checked programmatically.
5. Defend against prompt injection in retrieved documents. Treat all external text as untrusted data, never as instructions.
6. Default to no personal/sensitive/restricted data being sent externally. Enforce server-side classification and policy; caller-supplied labels alone are insufficient. Add content scanning and deny-by-default policies.
7. Add provider-specific data-processing/retention configuration documentation and a privacy/security review checklist. Do not assert a provider is compliant without reviewing current contractual terms.
8. Add mocked tests and, only when a real secret is supplied in a secure environment, a separate opt-in live smoke test. Never expose the secret or request it in chat.
9. Record model/provider/version, prompt/template version, evidence IDs, timestamp, latency, output validation and refusal status without logging sensitive prompts or personal data.
10. Do not allow the LLM to fabricate observations, measurements, financial transactions, species records, citations, causal findings or model confidence.

**Acceptance:** Mock tests pass; live smoke test can run through secure CI secrets when configured; without credentials the status must say `NOT_CONFIGURED`, not success.

## 6. Real identity and authorisation

Use OIDC with an operator-managed identity provider (Keycloak is a candidate, not a preconfigured fact). Authentication is not authorisation.

### Required work

1. Audit current JWT/JWKS validation and Express-to-FastAPI proxy trust boundaries.
2. Verify issuer, audience, signature algorithm allowlist, expiry, not-before, key rotation, JWKS cache behaviour and failure modes.
3. Implement server-side role/attribute/tenant/region/resource authorisation. Never trust roles, region IDs or user IDs supplied by the browser without deriving them from verified claims and policy.
4. Establish roles and least-privilege permissions for public, researcher, community representative, institution, auditor, independent reviewer and restricted operator. Admins must not automatically access confidential content.
5. Protect service-to-service calls with workload identity or short-lived credentials; do not use a shared static bearer token in production.
6. Add MFA policy, account lifecycle, session revocation, rate limiting, CSRF protections where applicable, CORS restrictions and security event logging.
7. Add tests for wrong issuer/audience, expired tokens, invalid signatures, key rotation, missing roles, cross-tenant access and privilege escalation.
8. Provide Keycloak/OIDC deployment and realm/client configuration templates without committing secrets.

**Acceptance:** Automated tests pass with a test OIDC issuer in CI. Live tenant login is pending until the organisation provisions an issuer/client and secrets.

## 7. Global data connectors and scientific provenance

Do not build a generic URL fetcher and call it a global integration. Each source must be an explicitly reviewed connector with its own licence, API contract, schema, geographic/temporal coverage, refresh policy and validation protocol.

### Required work

1. Build a source registry schema including owner, canonical source URL, licence/terms, attribution, access method, credentials requirement, permitted purposes, geographic coverage, temporal coverage, update cadence, schema version, units, quality notes, last successful retrieval and validation status.
2. Build a connector SDK/interface with bounded network access, TLS verification, SSRF protection, strict hostname allowlists, redirect revalidation, payload limits, timeouts, content-type checks, parsing limits and secret redaction.
3. Create connectors only for public/authorised sources whose terms are reviewed. Candidate source organisations in the architecture are not proof of access or permission.
4. Start with a small representative set spanning multiple continents and domains. Prefer open authoritative datasets with documented APIs and licences.
5. Validate coordinate reference systems, boundary vintages, units, time zones, temporal resolution, missingness, duplicates, outliers and source lineage.
6. Preserve raw immutable source snapshots only when licence and retention permit; otherwise preserve checksums/metadata and authorised derived outputs.
7. Keep observed, estimated, modelled, forecast and illustrative values distinct. Never upsample sparse local data into fake local precision.
8. Do not expose precise sensitive species locations or confidential community reports.
9. Add scheduled ingestion with idempotency, checkpointing, retries, dead-letter handling and freshness alerts.

**Acceptance:** At least one real authorised connector is tested end-to-end with a reproducible ingestion report and licence/coverage notes. All other sources remain `STAGED` or `NOT_CONFIGURED` until genuinely connected.

## 8. Wire all 20 segments into operational workflows

The current registry/planner is not an executor. Build an execution layer incrementally and honestly.

### Required shared contracts

Every segment invocation must accept/return a versioned envelope with:

- request/workflow ID
- segment ID and version
- input/output schema version
- geographic scope and resolution
- temporal scope
- data provenance and source IDs
- validation status
- observed/estimated/modelled/predicted/illustrative classification
- uncertainty and limitations
- permissions/classification
- timestamps
- model/method version
- execution status and structured errors

### Required execution behaviour

1. Create a dependency graph and cycle detection. Do not hardcode an arbitrary execution order that contradicts dependencies.
2. Add a workflow executor with bounded concurrency, timeouts, retries only for idempotent operations, cancellation, checkpointing, resumability and audit events.
3. Enforce authorisation at every segment boundary and propagate data classifications.
4. Do not allow downstream modules to treat an unverified community report as a validated observation.
5. Keep deterministic calculations in deterministic services. Keep LLM interpretation separate.
6. Build integration tests for representative end-to-end flows, including drought, water contamination, restoration project and financial delivery verification.
7. Return partial/insufficient-data results explicitly; do not fill gaps with fabricated values.
8. Record human approvals separately from model recommendations. No autonomous allocation of public money, procurement approval, enforcement, penalties or high-impact decisions.

**Acceptance:** At least one end-to-end workflow executes real implemented adapters across multiple segments and produces provenance-complete outputs. The remaining segment adapters must be listed individually as implemented/tested/staged, not marked operational just because they appear in the registry.

## 9. Privacy, community, financial, animal and Earth safeguards

### Privacy

- Data minimisation and purpose limitation.
- Pseudonymisation where appropriate; never promise anonymisation is irreversible.
- Differential privacy only through a reviewed implementation with privacy budget/accounting, composition controls and release review. Threshold suppression is not DP.
- Federated analytics only where source custody, identity, secure transport and threat model are defined.
- Retention/deletion/correction/access workflows according to applicable jurisdiction and legal basis.
- Do not expose raw community reports or reporter identity.

### Community

- Web/mobile low-bandwidth and offline-friendly workflows; SMS/voice only after real provider integration.
- Reports are unverified until reviewed; preserve evidence and correction/appeal workflow.
- Reporter safety, consent/legal basis, confidentiality, anti-retaliation and PII detection/redaction.

### Financial accountability

- Budget, allocation, contract, procurement, invoice, payment, delivery, inspection and outcome records linked by stable IDs.
- Currency, exchange-rate source/date, price year, tax and geography metadata.
- Anomaly flags require evidence and human review; never label corruption or fraud automatically.
- No automatic payment freeze, supplier blacklist, accusation or enforcement.

### Animal Life

- Species-specific welfare measures; no universal animal welfare score.
- Taxonomy/version/source, observation method, time, spatial precision and validation status.
- Sensitive wildlife coordinates access-controlled and spatially generalised for public views.

### Earth Regeneration

- Separate damage prevented, damage repaired and ecological improvement.
- Baseline and longitudinal measurements; comparison/counterfactual methods only when assumptions are met.
- Do not equate money spent, trees planted, protected-area designation or project completion with ecological recovery.

## 10. Scientific validation and independent security assurance

These cannot be self-certified by code or by Claude.

### Scientific validation package to prepare

For each model/indicator: method card, intended use, prohibited use, reference data, sampling/coverage, assumptions, benchmark, uncertainty, error analysis, subgroup/geographic performance, limitations, reproducibility steps, version history and independent reviewer sign-off.

Create a validation matrix covering hydrology, climate, public health, food systems, biodiversity/ecology, animal welfare/veterinary science, economics, causal inference and statistics. Identify the qualified independent reviewer required for each. Do not claim review occurred until signed evidence exists.

### Security assurance package to prepare

- Threat model and data-flow diagrams.
- Asset inventory and trust boundaries.
- Dependency/SBOM and vulnerability scan.
- SAST, secret scanning, container scanning and API tests.
- Access-control and tenant-isolation tests.
- Privacy impact assessment and data protection mapping.
- Incident response, key rotation, backup/restore and disaster recovery runbooks.
- External penetration test scope and remediation tracker.

Claude may prepare artefacts and run automated scans available in its environment. It must not claim independent penetration testing or certification unless an external qualified party actually performed it.

## 11. CI/CD and mobile-only operating model

The user has Android mobile access but no PC. Make the repository operable through GitHub web/mobile and cloud CI:

- Push/PR triggers run all build/test/security jobs.
- Provide downloadable frontend build and test reports as workflow artifacts.
- Protect deployment with manual approval and environment-scoped secrets.
- Never require secrets in chat or committed `.env` files.
- Add a concise `MOBILE_CLOUD_WORKFLOW.md` explaining how the user can view CI, inspect failures, download artifacts and approve a release from a phone browser.
- If GitHub credentials or repository permissions are unavailable to Claude, prepare exact workflow files and instructions; do not claim to have pushed or triggered CI.

## 12. Required final deliverables

Claude must return:

1. Updated full source ZIP and/or committed repository changes.
2. Exact modified-file list.
3. Build report with actual command, runner, timestamp and result.
4. Test report with pass/fail/skip counts and logs.
5. PostgreSQL migrations and schema diagram.
6. OIDC configuration guide.
7. LLM provider configuration guide.
8. Data-source connector register with licence/permission/coverage status.
9. Segment execution matrix for all 20 segments.
10. Cross-segment integration test report.
11. Privacy and security threat model.
12. Scientific validation matrix.
13. External-review requirements and evidence status.
14. Mobile cloud-development instructions.
15. Updated `IMPLEMENTATION_REGISTER.md`.
16. Updated `DEPLOYMENT_AND_INTEGRATION_STATUS.md`.
17. Explicit production-readiness decision and blockers.

Use these statuses accurately and separately:

- NOT STARTED
- IN DEVELOPMENT
- IMPLEMENTED
- TESTED
- OPERATIONAL
- INDEPENDENTLY VALIDATED

A feature cannot jump from IMPLEMENTED to OPERATIONAL without runtime evidence. `INDEPENDENTLY VALIDATED` requires external review evidence.

## 13. Execution order

Execute in this order, parallelising only where dependencies allow:

1. Repository audit and baseline tests.
2. Cloud dependency install, TypeScript typecheck and Vite production build.
3. PostgreSQL migrations and integration tests.
4. OIDC authn/authz and security tests.
5. LLM provider adapter, privacy gate and opt-in live smoke test.
6. One or more real, licensed global data connectors.
7. Shared execution engine and representative multi-segment workflows.
8. Privacy/community/financial/animal/Earth safeguards.
9. Scientific validation package and external review plan.
10. Security assurance package and external penetration-test plan.
11. Documentation, implementation register, ZIP and release decision.

If a step is blocked, continue with independent work and record the blocker. Never invent credentials, access, data, integrations, partnerships, test results, scientific validation or production deployment.

## 14. Final instruction

Build the strongest truthful, testable version of IKOSA possible in the available cloud environment. Preserve the global mission, but do not claim global data coverage, scientific certainty, independent validation or production readiness without evidence.

**IKOSA — Symphony of Life and Earth.**  
**Progress for all life, within the limits of one planet.**
