# IKOSA — Mobile-only cloud workflow

The project owner uses an Android phone and does not have a PC. Development and verification should run in cloud infrastructure.

## Repository owner steps (phone browser)

1. Open the IKOSA GitHub repository in Chrome and sign in.
2. Upload the updated source archive only if the repository is not already current; preferably let Claude work on a branch/PR rather than replacing the default branch directly.
3. Open **Actions** and select the IKOSA CI workflow.
4. After a push or pull request, open the latest run and inspect each job. A green workflow means only the checks actually included in that workflow passed.
5. Open the run's **Artifacts** section to download the production build and reports.
6. Review the PR diff and implementation register before merging.
7. Add provider/database/identity credentials only through GitHub **Settings → Secrets and variables → Actions** or the relevant cloud provider's secret manager. Never paste secrets into ChatGPT, Claude prompts, issues, source files or screenshots.
8. Configure production secrets in a protected GitHub Environment and require manual approval before deployment.

## What the owner must arrange externally

- A GitHub repository with Actions enabled and sufficient runner minutes.
- A managed PostgreSQL/PostGIS environment and separate migration/runtime credentials.
- An OIDC identity provider/tenant, issuer, audience, JWKS URL and role-claim mapping.
- An LLM provider account and API key if external model inference is desired, after privacy/contract review.
- Data-owner permissions, licences and credentials for each selected dataset.
- Independent domain experts for scientific validation.
- An independent security firm or qualified assessor for penetration testing and security review.

## What Claude should do without these resources

Prepare code, migrations, tests, workflow files, configuration templates, source connector interfaces, review packages and deployment runbooks. Keep live integrations marked NOT_CONFIGURED until actual credentials/permissions and successful runtime evidence exist.
