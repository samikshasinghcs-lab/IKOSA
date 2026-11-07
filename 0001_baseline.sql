-- 0001 baseline: reproduces the schema that shipped in the Batch 5 checkpoint. Idempotent.
CREATE TABLE IF NOT EXISTS community_reports (
 report_id TEXT PRIMARY KEY, created_at TEXT NOT NULL, category TEXT NOT NULL, description TEXT NOT NULL,
 location_generalised TEXT, language TEXT NOT NULL, consent_record TEXT NOT NULL,
 status TEXT NOT NULL DEFAULT 'received', evidence_digest TEXT
);
CREATE TABLE IF NOT EXISTS audit_events (
 sequence BIGSERIAL PRIMARY KEY, event_id TEXT NOT NULL UNIQUE, occurred_at TEXT NOT NULL,
 actor_subject TEXT NOT NULL, action TEXT NOT NULL, resource_type TEXT NOT NULL, resource_id TEXT NOT NULL,
 payload_json TEXT NOT NULL, previous_hash TEXT NOT NULL, event_hash TEXT NOT NULL UNIQUE
);
CREATE TABLE IF NOT EXISTS community_report_reviews (
 review_id TEXT PRIMARY KEY, report_id TEXT NOT NULL REFERENCES community_reports(report_id),
 reviewed_at TEXT NOT NULL, reviewer_subject TEXT NOT NULL, previous_status TEXT NOT NULL,
 new_status TEXT NOT NULL, reason_digest TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS source_registry (
 source_id TEXT PRIMARY KEY, metadata_json TEXT NOT NULL, registered_at TEXT NOT NULL, registered_by TEXT NOT NULL
);
CREATE OR REPLACE FUNCTION ikosa_reject_audit_mutation() RETURNS trigger AS $$
BEGIN RAISE EXCEPTION 'IKOSA audit records are append-only'; END;
$$ LANGUAGE plpgsql;
DROP TRIGGER IF EXISTS audit_events_no_update ON audit_events;
CREATE TRIGGER audit_events_no_update BEFORE UPDATE OR DELETE ON audit_events
FOR EACH ROW EXECUTE FUNCTION ikosa_reject_audit_mutation();
CREATE OR REPLACE FUNCTION ikosa_reject_review_mutation() RETURNS trigger AS $$
BEGIN RAISE EXCEPTION 'IKOSA review history is append-only'; END;
$$ LANGUAGE plpgsql;
DROP TRIGGER IF EXISTS community_reviews_no_update ON community_report_reviews;
CREATE TRIGGER community_reviews_no_update BEFORE UPDATE OR DELETE ON community_report_reviews
FOR EACH ROW EXECUTE FUNCTION ikosa_reject_review_mutation();
CREATE INDEX IF NOT EXISTS idx_reports_created ON community_reports(created_at);
CREATE INDEX IF NOT EXISTS idx_reports_status ON community_reports(status);
