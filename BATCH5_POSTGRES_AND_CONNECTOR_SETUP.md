# IKOSA Batch 5 — PostgreSQL, orchestration and connector setup

## Local development
1. Copy `.env.example` to `.env`.
2. Leave `IKOSA_DATABASE_URL` empty to use the local SQLite development database.
3. Install Python dependencies: `npm run python:install` (or `python -m pip install -r services/ai_gateway/requirements.txt`).
4. Start the Python service: `npm run python:dev`.
5. Run tests: `npm run python:test`.

## PostgreSQL deployment template
1. Set a strong `IKOSA_POSTGRES_PASSWORD` through a secrets manager or protected deployment environment.
2. Set `IKOSA_OIDC_ISSUER`, `IKOSA_OIDC_AUDIENCE`, `IKOSA_OIDC_JWKS_URL`, and `IKOSA_ALLOWED_ORIGINS`.
3. Set LLM endpoint/model/key only after provider privacy, retention and data-processing terms are reviewed.
4. Set `IKOSA_DATABASE_URL` for a managed PostgreSQL service, or use the included production Compose topology for a controlled evaluation environment.
5. Run database migration, backup, restore, failover and audit-chain tests before onboarding real records.

`docker-compose.production.yml` is a topology template, not a certified deployment. It does not supply TLS ingress, secrets management, observability, WAF, backup automation, disaster recovery, high availability or independent assurance.

## Allowlisted data retrieval
Set `IKOSA_DATA_SOURCE_ALLOWED_HOSTS` to exact hostnames approved by the data owner and organisation. `/v1/connectors/fetch` accepts HTTPS only, rejects redirects and non-public addresses, and caps responses at 2 MB. Retrieval status is `retrieved_unvalidated`: it does not verify licence, source authority, schema, units, geographic coverage, scientific validity or downstream suitability. Build source-specific parsers and validation protocols before treating any retrieved payload as a dataset.

## Shared workflows
`GET /v1/orchestration/segments` exposes the 20-segment dependency registry. `POST /v1/orchestration/workflow` creates an audited workflow plan and reports upstream dependencies. It intentionally returns `plan_created_not_executed`; production segment execution adapters, event delivery, retries, idempotency, durable workflow state and end-to-end acceptance tests remain to be built.

## External blockers
A real LLM provider credential, real OIDC tenant, authorised source agreements/credentials, live PostgreSQL endpoint and independent scientific/security reviewers must be supplied by the responsible organisation. These cannot be safely invented or embedded in source code.
