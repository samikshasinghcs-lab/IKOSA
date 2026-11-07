# IKOSA frontend build and deployment

## Package manager

The repository uses Bun 1.2.15 because the committed lockfile is `bun.lock` (lockfile v2). Do not run `npm install` against this repository unless an npm lockfile is deliberately introduced and committed.

```bash
# Install Bun 1.2.15 using the official Bun installer or package manager.
bun --version
bun install --frozen-lockfile
bun run lint
bun run build
```

CI performs the same frozen install, TypeScript check, and Vite build. The build must pass before merging.

## Container build

```bash
docker compose -f docker-compose.production.yml build
```

The app container serves the Vite `dist/` output and Express API on port 3000. Bind it behind a TLS-terminating reverse proxy or managed ingress; do not expose the container directly to the public internet without TLS, rate limiting, request-size limits, and security headers.

## External production prerequisites

Set secrets in a deployment secret manager, not in source control:

- `IKOSA_POSTGRES_PASSWORD` (database bootstrap/migration owner)
- `IKOSA_APP_DB_PASSWORD` (restricted runtime database role)
- `IKOSA_OIDC_ISSUER`
- `IKOSA_OIDC_AUDIENCE`
- `IKOSA_OIDC_JWKS_URL`
- `IKOSA_LLM_BASE_URL`
- `IKOSA_LLM_MODEL`
- `IKOSA_LLM_API_KEY`
- `IKOSA_ALLOWED_ORIGINS`
- `IKOSA_DATA_SOURCE_ALLOWED_HOSTS`

The PostgreSQL compose topology creates a restricted `ikosa_app` runtime role. A one-shot migration container applies schema DDL using the separate bootstrap/migration credential before the API starts. The application runtime does not run schema DDL.

The identity provider must issue RS256-signed access tokens whose issuer, audience, JWKS and role claims match the API configuration. Create and review roles/scopes with the identity administrator before enabling users. No production tenant or credentials are included in this repository.

The LLM adapter uses an OpenAI-compatible chat-completions interface. Validate the provider's data-processing terms, retention, region, training policy and security controls before sending any evidence. Internal evidence remains disabled by default.

A host allowlist only permits retrieval from a named HTTPS host; it does not certify that the dataset is authoritative, licensed, accurate, or scientifically validated. Each connector needs source-specific mapping, licensing review, schema validation, provenance and quality checks.

## Important limitation

This compose file is deployment scaffolding. It does not provision an identity tenant, provider account, authorised institutional data agreements, TLS ingress, backups, external monitoring, scientific reviewers or independent penetration testing. Do not describe the deployment as production-ready until these are completed and evidenced.
