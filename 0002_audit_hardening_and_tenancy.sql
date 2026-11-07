-- 0002: tenant/region columns, PII flags, audit anti-fork + TRUNCATE guard, privilege hygiene. Idempotent.
ALTER TABLE community_reports ADD COLUMN IF NOT EXISTS tenant_id TEXT NOT NULL DEFAULT 'unassigned';
ALTER TABLE community_reports ADD COLUMN IF NOT EXISTS region_id TEXT;
ALTER TABLE community_reports ADD COLUMN IF NOT EXISTS pii_flags TEXT NOT NULL DEFAULT '';
CREATE INDEX IF NOT EXISTS idx_reports_tenant_created ON community_reports(tenant_id, created_at);
-- A hash may have at most one successor: concurrent writers cannot fork the chain.
CREATE UNIQUE INDEX IF NOT EXISTS audit_events_previous_hash_key ON audit_events(previous_hash);
CREATE OR REPLACE FUNCTION ikosa_reject_truncate() RETURNS trigger AS $$
BEGIN RAISE EXCEPTION 'IKOSA append-only tables cannot be truncated'; END;
$$ LANGUAGE plpgsql;
DROP TRIGGER IF EXISTS audit_events_no_truncate ON audit_events;
CREATE TRIGGER audit_events_no_truncate BEFORE TRUNCATE ON audit_events
FOR EACH STATEMENT EXECUTE FUNCTION ikosa_reject_truncate();
DROP TRIGGER IF EXISTS community_reviews_no_truncate ON community_report_reviews;
CREATE TRIGGER community_reviews_no_truncate BEFORE TRUNCATE ON community_report_reviews
FOR EACH STATEMENT EXECUTE FUNCTION ikosa_reject_truncate();
REVOKE UPDATE, DELETE, TRUNCATE ON audit_events, community_report_reviews FROM PUBLIC;
