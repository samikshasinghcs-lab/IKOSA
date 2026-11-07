import unittest
from unittest.mock import patch
from fastapi import HTTPException
from app.main import SEGMENT_REGISTRY
from app.db import POSTGRES_MIGRATION, PostgresCompat
from app.connectors import validate_public_https_url

class FakeConnection:
    def __init__(self): self.calls = []
    def execute(self, sql, params=()):
        self.calls.append((sql, params))
        return self
    def close(self): pass

class IntegrationArchitectureTests(unittest.TestCase):
    def test_all_twenty_segments_registered_once(self):
        ids = [item["segment"] for item in SEGMENT_REGISTRY]
        self.assertEqual(ids, list(range(1, 21)))
        self.assertEqual(len({item["name"] for item in SEGMENT_REGISTRY}), 20)

    def test_postgres_migration_contains_production_tables_and_guards(self):
        self.assertIn("BIGSERIAL", POSTGRES_MIGRATION)
        self.assertIn("CREATE TRIGGER audit_events_no_update", POSTGRES_MIGRATION)
        self.assertIn("CREATE TRIGGER community_reviews_no_update", POSTGRES_MIGRATION)

    def test_postgres_compat_translates_placeholders_and_begin(self):
        fake = FakeConnection()
        db = PostgresCompat(fake)
        db.execute("BEGIN IMMEDIATE")
        db.execute("SELECT * FROM community_reports WHERE report_id=?", ("r-1",))
        self.assertEqual(fake.calls[0][0], "BEGIN")
        self.assertEqual(fake.calls[1], ("SELECT * FROM community_reports WHERE report_id=%s", ("r-1",)))

    def test_connector_rejects_http(self):
        with patch("app.connectors._allowed_hosts", return_value={"data.example.org"}):
            with self.assertRaises(HTTPException):
                validate_public_https_url("http://data.example.org/file.csv")

    def test_connector_requires_explicit_allowlist(self):
        with patch("app.connectors._allowed_hosts", return_value=set()):
            with self.assertRaises(HTTPException):
                validate_public_https_url("https://data.example.org/file.csv")

    def test_connector_rejects_credentials_in_url(self):
        with patch("app.connectors._allowed_hosts", return_value={"data.example.org"}):
            with self.assertRaises(HTTPException):
                validate_public_https_url("https://user:pass@data.example.org/file.csv")

if __name__ == "__main__":
    unittest.main()
