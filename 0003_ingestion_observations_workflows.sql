-- 0003: observations store, ingestion runs/checkpoints/dead letters, workflow runs/checkpoints. Idempotent.
-- No PostGIS: nothing in this schema uses spatial geometry yet (country-level ISO3 identifiers only).
CREATE TABLE IF NOT EXISTS observations (
 observation_id BIGSERIAL PRIMARY KEY, source_id TEXT NOT NULL, series_code TEXT NOT NULL,
 geography_id TEXT NOT NULL, geography_level TEXT NOT NULL, period TEXT NOT NULL,
 value DOUBLE PRECISION, value_key TEXT NOT NULL, unit TEXT NOT NULL,
 value_class TEXT NOT NULL CHECK (value_class IN ('observed','estimated','modelled','forecast','illustrative')),
 validation_status TEXT NOT NULL, retrieved_at TEXT NOT NULL, snapshot_sha256 TEXT NOT NULL, run_id TEXT NOT NULL,
 UNIQUE (source_id, series_code, geography_id, period, value_key)
);
CREATE INDEX IF NOT EXISTS idx_obs_lookup ON observations(series_code, geography_id, period);
CREATE TABLE IF NOT EXISTS ingestion_runs (
 run_id TEXT PRIMARY KEY, source_id TEXT NOT NULL, started_at TEXT NOT NULL, finished_at TEXT,
 status TEXT NOT NULL CHECK (status IN ('running','succeeded','failed')), attempts INTEGER NOT NULL DEFAULT 0,
 records_accepted INTEGER NOT NULL DEFAULT 0, records_rejected INTEGER NOT NULL DEFAULT 0,
 snapshot_sha256 TEXT, error_code TEXT, report_json TEXT
);
CREATE INDEX IF NOT EXISTS idx_ingest_runs_source ON ingestion_runs(source_id, started_at);
CREATE TABLE IF NOT EXISTS ingestion_checkpoints (
 source_id TEXT NOT NULL, scope_key TEXT NOT NULL, last_period TEXT, updated_at TEXT NOT NULL,
 PRIMARY KEY (source_id, scope_key)
);
CREATE TABLE IF NOT EXISTS ingestion_dead_letters (
 dead_letter_id TEXT PRIMARY KEY, run_id TEXT NOT NULL, source_id TEXT NOT NULL, scope_key TEXT NOT NULL,
 failed_at TEXT NOT NULL, attempts INTEGER NOT NULL, error_code TEXT NOT NULL, error_detail TEXT
);
CREATE TABLE IF NOT EXISTS workflow_runs (
 run_id TEXT PRIMARY KEY, workflow_id TEXT NOT NULL, template TEXT NOT NULL, tenant_id TEXT NOT NULL,
 requested_by TEXT NOT NULL, geography_id TEXT NOT NULL,
 status TEXT NOT NULL CHECK (status IN ('running','completed','partial','failed','cancelled')),
 created_at TEXT NOT NULL, updated_at TEXT NOT NULL, result_json TEXT
);
CREATE INDEX IF NOT EXISTS idx_workflow_runs_tenant ON workflow_runs(tenant_id, created_at);
CREATE TABLE IF NOT EXISTS workflow_steps (
 run_id TEXT NOT NULL REFERENCES workflow_runs(run_id), segment INTEGER NOT NULL CHECK (segment BETWEEN 1 AND 20),
 status TEXT NOT NULL, attempts INTEGER NOT NULL DEFAULT 0, input_hash TEXT, output_json TEXT,
 started_at TEXT, finished_at TEXT, error_json TEXT,
 PRIMARY KEY (run_id, segment)
);
