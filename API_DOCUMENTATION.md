# IKOSA — Symphony of Life and Earth
## Complete API Specification & Interface Reference
### All 20 Segments (Batches 1, 2, 3 & 4 Complete Global Architecture)

**Version**: `v4.0.0` (Complete 20-Segment Global Intelligence, Coordination & Impact Release)  
**Base Path**: `/api/v1`  
**Protocol**: REST / JSON (International SI Standard Units)  
**Security & Governance**: Least-Privilege Role-Based Access Control (RBAC) across 7 Tiers  
**Audience**: Scientific researchers, national custodians, intergovernmental auditors, public observers  

---

### Core Architectural Guarantees
1. **Planetary Neutrality**: Zero single-country assumptions or hardcoded Indian administrative structures. Supported by ISO 3166-1 alpha-3 identifiers and transboundary biophysical basins.
2. **Dual-Value Model**: Original measurements and customary units are permanently preserved alongside standardized SI metrics.
3. **Cryptographic Lineage**: Every observation response provides an immutable SHA-256 fingerprint (`ikosa_prov_sha256_*`).
4. **Coverage Decoupling**: Geographic Coverage $\neq$ Data Coverage $\neq$ Intelligence Coverage.
5. **Anti-Surveillance Guarantee**: Purpose limitation enforced; zero personal profiling, tracking of individuals, or diagnostic surveillance.
6. **Epistemological Integrity**: Strict differentiation between Established Causal Laws, Statistical Correlations, Direct Observations, Hypotheses, and Scenario Projections.
7. **Ethical AI Invariant**: Zero automated blind rejection of candidates in employment matching; human review and explainable bridge training mandatory.
8. **Uncertainty Preservation**: All forecasts must provide 80% and 95% prediction intervals; explicit refusal on sample size $n < \text{minimumRequired}$.
9. **Decision-Support vs Prediction**: Scenarios represent plausible probabilistic trajectories for planning, never guaranteed predictions.
10. **Strict Human Sign-Off**: Zero autonomous allocation of public funds or deployment of irreversible interventions; human decision-makers retain exclusive authority.
11. **Animals as Sentient Beings**: Animals have independent welfare requirements evaluated via Five Freedoms; endangered species locations obfuscated to prevent poaching.
12. **3-Dimensional Regeneration**: Measures actual ecological recovery (1. Damage Prevented, 2. Damage Repaired, 3. Ecological Improvement); seedling disbursement $\neq$ forest recovery.
13. **Anomaly $\neq$ Corruption**: Financial discrepancies mandate technical human review without autonomous accusation or blacklisting.

---

### Complete Endpoint Registry (All 20 Segments)

| Segment | Method | Endpoint | Description |
| :--- | :--- | :--- | :--- |
| **01** | `GET` | `/api/v1/sources` | Lists registered international/national data providers |
| **01** | `POST` | `/api/v1/sources` | Registers a new international or national data source |
| **01** | `GET` | `/api/v1/sources/:id` | Technical metadata, reliability grade, and licensing |
| **01** | `POST` | `/api/v1/sources/:id/test-connection` | Authenticated ping and schema handshake |
| **01** | `GET` | `/api/v1/datasets` | Dataset catalogue across all 9 IKOSA pillars |
| **01** | `GET` | `/api/v1/datasets/:id` | Dataset metadata and standardised sample observations |
| **01** | `POST` | `/api/v1/ingestion/jobs` | Dispatches raw CSV/JSON payload into ingestion pipeline |
| **01** | `GET` | `/api/v1/ingestion/jobs` | Historical and active ingestion pipeline run records |
| **01** | `GET` | `/api/v1/provenance/:id` | Cryptographic transformation DAG for an observation |
| **02** | `GET` | `/api/v1/geography/entities` | Sovereign administrative entities (Admin Level 0–3) |
| **02** | `GET` | `/api/v1/geography/basins` | Transboundary biophysical catchments and biomes |
| **02** | `GET` | `/api/v1/geography/sites` | Operational infrastructure, hospital, farm, reservoir sites |
| **02** | `POST` | `/api/v1/geography/spatial-query` | Point-in-polygon containment & basin proximity query |
| **02** | `GET` | `/api/v1/geography/coverage` | Independent audit matrix for geographic, data, intelligence |
| **03** | `GET` | `/api/v1/quality/workflow` | 9-stage scientific validation gatekeeper steps |
| **03** | `GET` | `/api/v1/quality/reproducibility` | Immutable reproducibility ledger with SHA-256 hashes |
| **03** | `GET` | `/api/v1/quality/uncertainty` | 95% Confidence Intervals & measurement uncertainty models |
| **03** | `GET` | `/api/v1/quality/reports` | Multi-pillar completeness scores and anomaly logs |
| **04** | `GET` | `/api/v1/governance/pias` | Approved and pending Privacy Impact Assessments |
| **04** | `GET` | `/api/v1/governance/data-rights` | GDPR, LGPD, Kenya DPA data rights subject requests |
| **04** | `GET` | `/api/v1/governance/audit-logs` | Immutable access audit ledger tracking actions |
| **04** | `POST` | `/api/v1/governance/simulate-access` | Simulates least-privilege role permissions against tiers |
| **05** | `GET` | `/api/v1/water/availability` | Freshwater availability and Falkenmark water stress ratios |
| **05** | `GET` | `/api/v1/water/access` | WHO/UNICEF JMP safely managed drinking water metrics |
| **05** | `GET` | `/api/v1/water/quality` | Chemical and microbiological telemetry from monitoring stations |
| **05** | `GET` | `/api/v1/water/aquifers` | NASA GRACE gravimetric anomalies & depletion trends |
| **05** | `GET` | `/api/v1/water/infrastructure` | Critical reservoirs, dams, reverse osmosis, MBR plants |
| **05** | `GET` | `/api/v1/water/risks` | Multi-hazard composite planetary water risk radar |
| **05** | `GET` | `/api/v1/water/cross-pillar-linkages` | 10 cross-pillar empirical linkages with quantitative impacts |
| **06** | `GET` | `/api/v1/food/security` | FAO PoU, FIES moderate/severe, food affordability index |
| **06** | `GET` | `/api/v1/food/crops` | Crop yields (kg/ha), soil organic carbon %, nitrogen use |
| **06** | `GET` | `/api/v1/food/cold-chain` | Cold-chain hubs, post-harvest losses, solar refrigeration |
| **06** | `GET` | `/api/v1/food/livestock` | Stocking densities, veterinary proximity, welfare audits |
| **06** | `GET` | `/api/v1/food/fisheries` | Catches vs MSY, aquatic health, bycatch mitigation |
| **06** | `GET` | `/api/v1/food/alternative-proteins` | Precision fermentation & cellular meat (TRL labeled) |
| **07** | `GET` | `/api/v1/energy/access` | Electricity access %, grid reliability SAIDI/SAIFI |
| **07** | `GET` | `/api/v1/energy/facilities` | Clean generation facilities (Installed MW vs Delivered GWh) |
| **07** | `GET` | `/api/v1/energy/storage` | Grid storage assets (BESS, pumped hydro, flow batteries) |
| **07** | `GET` | `/api/v1/energy/grid` | Transmission losses %, peak demand, transformer health |
| **07** | `GET` | `/api/v1/energy/emerging` | Solid-state batteries, green hydrogen, SMRs (TRL rated) |
| **08** | `GET` | `/api/v1/health/access` | Universal Health Coverage (UHC) index, physician density |
| **08** | `GET` | `/api/v1/health/indicators` | Maternal mortality, under-5 mortality, DALY disease burden |
| **08** | `GET` | `/api/v1/health/surveillance` | Anomaly alert signals vs official health declarations |
| **08** | `GET` | `/api/v1/health/environmental` | PM2.5 exposure, extreme heat vulnerability, arsenic risk |
| **08** | `GET` | `/api/v1/health/veterinary` | WOAH zoonotic outbreak tracking, spillover hazard zones |
| **09** | `GET` | `/api/v1/climate/observations` | WMO synoptic stations, temperature anomalies, SPEI |
| **09** | `GET` | `/api/v1/climate/extreme-weather` | Multi-hazard events (cyclones, droughts, wildfires) |
| **09** | `GET` | `/api/v1/climate/emissions` | UNFCCC sectoral inventories (Scope 1, 2, 3 biogenic) |
| **09** | `GET` | `/api/v1/climate/adaptation` | Community resilience and coastal nature-based projects |
| **10** | `GET` | `/api/v1/habitat/settlements` | Informal settlement upgrading, urban heat differentials |
| **10** | `GET` | `/api/v1/habitat/infrastructure` | Transit, stormwater drainage, seismic resilience audits |
| **10** | `GET` | `/api/v1/habitat/biomes` | WWF Terrestrial Biomes, canopy cover %, fragmentation |
| **10** | `GET` | `/api/v1/habitat/corridors` | Transboundary wildlife migratory routes & pinch-points |
| **10** | `GET` | `/api/v1/habitat/restoration` | Multi-year monitored ecological recovery sites |
| **11** | `GET` | `/api/v1/circular/material-flows` | Material flows (biomass, critical minerals, polymers) |
| **11** | `GET` | `/api/v1/circular/waste-streams` | Generation, formal collection, recycling vs landfill fates |
| **11** | `GET` | `/api/v1/circular/plastic-pollution` | Mismanaged plastics, riverine export, microplastics/m³ |
| **11** | `GET` | `/api/v1/circular/ewaste` | Per capita e-waste, informal processing risks, metals |
| **11** | `GET` | `/api/v1/circular/symbiosis` | Kalundborg/Ulsan by-product exchanges, waste heat |
| **11** | `GET` | `/api/v1/circular/organic-recovery` | Biogas AD, composting, soil N-P-K nutrient recycling |
| **11** | `GET` | `/api/v1/circular/innovations` | Black mass refining, textile depolymerisation (TRL) |
| **11** | `GET` | `/api/v1/circular/pollution-impacts` | Soil/water heavy metal & PFAS contamination |
| **12** | `GET` | `/api/v1/employment/labour-markets` | Participation, headline/youth unemp., informal work % |
| **12** | `GET` | `/api/v1/employment/skills` | ISCO-08 occupational demand, shortages, green skills |
| **12** | `GET` | `/api/v1/employment/matches` | Explainable competency matching & human review status |
| **12** | `GET` | `/api/v1/employment/forecasts` | 2030 workforce projections, emerging vs sunset roles |
| **12** | `GET` | `/api/v1/employment/green-jobs` | Clean tech & ecological restoration jobs, wages, gender |
| **12** | `GET` | `/api/v1/employment/fair-standards` | Living wage benchmark, collective bargaining, safety |
| **13** | `GET` | `/api/v1/education/access` | Primary/secondary enrolment, gender parity, spending |
| **13** | `GET` | `/api/v1/education/infrastructure` | Electricity, drinking water, disability access, internet |
| **13** | `GET` | `/api/v1/education/assessments` | PISA, TIMSS, EGRA learning poverty benchmarks |
| **13** | `GET` | `/api/v1/education/accessible-paths` | Low-bandwidth (< 35 kbps) zero-surveillance learning |
| **13** | `GET` | `/api/v1/education/credentials` | Verifiable credentials with practical field audits |
| **13** | `GET` | `/api/v1/education/pathways` | Vocational-to-employment placement rates & starting pay |
| **14** | `GET` | `/api/v1/graph/nodes` | Interdependency graph nodes across 9 pillars |
| **14** | `GET` | `/api/v1/graph/edges` | Edges classified by evidence (Causal, Correlation, etc.) |
| **14** | `GET` | `/api/v1/graph/traverse/:nodeId` | Multi-hop traversal with cumulative confidence decay |
| **14** | `GET` | `/api/v1/graph/impact-chain/:nodeId` | Simulates forward cascading cross-pillar impacts |
| **14** | `GET` | `/api/v1/graph/summary` | Graph density, degree metrics, pillar representation |
| **15** | `GET` | `/api/v1/predictive/models` | Scientifically validated model registry catalogue |
| **15** | `GET` | `/api/v1/predictive/models/:modelId` | Model input schema, assumptions, and limitations |
| **15** | `POST` | `/api/v1/predictive/forecast` | Runs forecasting with 80%/95% prediction intervals |
| **16** | `GET` | `/api/v1/scenario/catalog` | Catalog across 10 global disaster & stress categories |
| **16** | `GET` | `/api/v1/scenario/simulate/:scenarioId` | Projections with cross-pillar cascades & sensitivity matrix |
| **16** | `POST` | `/api/v1/scenario/compare` | Contrasts Scenario A vs B deltas and cascade paths |
| **17** | `GET` | `/api/v1/intervention/registry` | Multi-domain intervention database across all 11 domains |
| **17** | `GET` | `/api/v1/intervention/pareto` | Multi-objective Pareto frontier sets & non-negotiable rights |
| **17** | `POST` | `/api/v1/intervention/approve/:id` | Human audit sign-off (Zero autonomous fund allocation) |
| **18** | `GET` | `/api/v1/animals/populations` | Animal populations (7 categories; coordinates obfuscated) |
| **18** | `GET` | `/api/v1/animals/welfare` | Five Freedoms assessments & welfare metrics |
| **18** | `POST` | `/api/v1/animals/welfare/audit` | Submits new Five Freedoms inspection record |
| **19** | `GET` | `/api/v1/regeneration/projects` | 3D Regeneration (Prevented, Repaired, Improved) |
| **19** | `GET` | `/api/v1/regeneration/projects/:id` | Single project audit, native survival %, canopy cover |
| **20** | `GET` | `/api/v1/accountability/reports` | Community whistleblower incident reports |
| **20** | `POST` | `/api/v1/accountability/reports` | Submits community report with cryptographic receipt hash |
| **20** | `GET` | `/api/v1/accountability/financial-chains` | Traceable funding-to-ground chain (Anomaly != Corruption) |
| **20** | `GET` | `/api/v1/accountability/five-dimensional-impacts` | 5D impact scores (Human, Animal, Eco, Econ, Inst) |
| **20** | `GET` | `/api/v1/accountability/failed-interventions` | Public registry of terminated projects & lessons learned |
| **SYNERGY** | `GET` | `/api/v1/batch4/synergies` | Batch 4 cross-pillar leverage and planetary feedback loops |
| **RELEASE** | `GET` | `/api/v1/download/zip` | Downloads `ikosa-platform-batch4-checkpoint.zip` |
| **RELEASE** | `GET` | `/api/v1/download/batch4-zip` | Direct URL for Batch 4 release ZIP |
| **RELEASE** | `GET` | `/download` | Direct browser download alias for release archive |


## Batch 4 API contract corrections (audit checkpoint)

The entries above describe intended capabilities and must not be interpreted as production guarantees. Current implementation constraints:

- `GET /api/v1/scenario/simulate/:scenarioId` returns **422 `rejected_insufficient_data`** until a validated geographic observation bundle and versioned executable model are provided. It no longer returns canned numerical impacts.
- Scenario catalogues, intervention registry/Pareto records, animal populations/welfare benchmarks, regeneration projects, financial chains and impact/failure records are **illustrative benchmark fixtures**, not live operational data.
- `POST /api/v1/intervention/approve/:id` returns **503** until server-side institutional authentication and reviewer authorisation are implemented.
- Sensitive animal habitat locations are obfuscated for every caller. A query-string role is not an access credential.
- `GET /api/v1/accountability/reports` returns redacted summaries only. Full evidence is not exposed through the public listing route.
- `POST /api/v1/accountability/reports` creates a SHA-256 receipt digest, but reports currently reside in process memory. This is not a durable append-only audit ledger.
- `POST /api/v1/animals/welfare/audit` validates five 0–100 fields and marks submitted assessments unverified. It does not certify an independent audit.

No authentication, durable database, migration framework, institutional identity integration or production audit ledger is included in this checkpoint.

---

# Batch 5 — Python Intelligence & Governance Sidecar

The Python sidecar runs independently from the existing Express/React application. Default local address: `http://127.0.0.1:8000`. OpenAPI documentation: `/docs`.

## Routes

| Method | Route | Access | Behaviour |
|---|---|---|---|
| GET | `/health` | Public | Service status and configuration presence only |
| GET | `/v1/capabilities` | Public | Lists implemented and explicitly non-operational capabilities |
| POST | `/v1/ai/grounded-answer` | Authenticated | Evidence-required LLM response; 503 when provider is not configured |
| POST | `/v1/community/reports` | Authenticated | Stores a minimised report with `received_unverified` status |
| GET | `/v1/community/reports/public` | Public | Returns only records explicitly marked `verified_public` or `closed_public` |
| GET | `/v1/community/reports/restricted` | Reviewer/caseworker/admin | Restricted report access, audited |
| POST | `/v1/scenarios/execute` | Authenticated | Returns HTTP 422 until a validated model adapter is registered |
| POST | `/v1/finance/screen` | Auditor/financial reviewer/admin | Rule-based review flags; not a finding of misconduct |
| GET | `/v1/audit/verify` | Auditor/admin | Verifies local SQLite hash chain |
| POST | `/v1/audit/events` | Auditor/admin | Appends a manually supplied audit event |

## Authentication

OIDC is the default. Configure `IKOSA_OIDC_ISSUER`, `IKOSA_OIDC_AUDIENCE` and `IKOSA_OIDC_JWKS_URL`. JWT signature is checked against JWKS; issuer, audience, expiry and required claims are validated. Role claims are read from `roles`; scopes are read from `scope`.

For local-only development, explicitly set `IKOSA_AUTH_MODE=development` and a long random `IKOSA_DEV_BEARER_TOKEN`. This mode grants a local operator role and must never be used in production.

## Express proxy

The existing Express application exposes:

- `GET /api/v1/ai/capabilities`
- `POST /api/v1/ai/grounded-answer`

Set `IKOSA_PYTHON_API_URL` to the sidecar base URL. The proxy forwards the bearer token and fails with 503 when the sidecar is unavailable. It does not generate a fallback answer.

## Shared contract

`contracts/intelligence-envelope.schema.json` defines a common envelope with capability, geography, temporal metadata, provenance, validation status, classification and payload. Existing segment types are not yet fully migrated to this schema; compatibility adapters and contract tests remain outstanding.

## Additional Batch 5 analytical workflows

All routes below require a valid bearer token and role claims from the configured identity provider (or the explicit local-only development mode):

- `POST /v1/privacy/aggregate` — threshold-suppressed grouped aggregation. Requires a distinct-unit identifier field and minimum group size. This is not differential privacy and does not guarantee anonymity; outputs require disclosure review.
- `POST /v1/interventions/pareto` — transparent Pareto frontier over caller-supplied numeric objectives, with hard feasibility constraints. It returns non-dominated options and never approves or selects an intervention. Rights, privacy, legal and safety criteria are rejected as optimisation objectives and must remain hard gates.
- `POST /v1/impact/difference-in-differences` — computes a difference-in-differences contrast from four supplied measurements. It explicitly returns `causal_interpretation: not_established`; statistical uncertainty and study-design validation are not supplied by this simple calculator.
- `POST /v1/data-sources` and `GET /v1/data-sources` — persist source metadata. Registration does not establish licence validity, data authority, geographic coverage or a live connector.
- `POST /v1/community/reports/{report_id}/review` — authorised community report status transitions with append-only review metadata and audit events. Allowed transitions are enforced; scientific verification still requires evidence and qualified review.

LLM processing controls:

- Public-classified evidence only by default.
- Internal evidence requires explicit `IKOSA_LLM_ALLOW_INTERNAL_EVIDENCE=true` after privacy, legal, security and provider review.
- Personal data declared in an evidence item is rejected.
- Evidence excerpts and user questions are treated as untrusted content; embedded instructions must not be followed.
- Provider credentials and external model processing agreements are deployment responsibilities.


## Batch 5 — Cross-segment orchestration and authorised connector retrieval

### `GET /v1/orchestration/segments`
Requires an authenticated bearer token. Returns the 20-segment dependency registry. This is an architectural registry and does not claim every segment has a live execution adapter.

### `POST /v1/orchestration/workflow`
Requires analyst, planner, reviewer or administrator role. Required fields: `workflow_id`, `geography_id`, `input_references`, and `requested_segments` (integer segment IDs 1–20). Creates an auditable workflow plan and lists upstream dependencies. Current response is `plan_created_not_executed`; no scientific outputs are fabricated.

### `POST /v1/connectors/fetch`
Requires data_steward or administrator role. Accepts an HTTPS `url` whose exact hostname must be included in `IKOSA_DATA_SOURCE_ALLOWED_HOSTS`. Rejects embedded URL credentials, non-HTTPS URLs, non-public DNS addresses, redirects and responses above 2 MB. Returns bytes as text with `validation_status=retrieved_unvalidated`. Retrieval is not source verification, licence approval, schema validation or scientific validation. Source-specific adapters and authorised credentials remain deployment work.

## Database configuration

Local development defaults to SQLite via `IKOSA_DATABASE_PATH`. Production topology supports PostgreSQL through `IKOSA_DATABASE_URL` and the `psycopg` driver. PostgreSQL schema setup includes append-only triggers for audit and community review records. Configure a managed PostgreSQL service, TLS, backups, point-in-time recovery, secrets management, network policy and tested restore procedures before production. A PostgreSQL server connection was not available during this build; the PostgreSQL migration and DB-API compatibility path have not been integration-tested against a live server.
