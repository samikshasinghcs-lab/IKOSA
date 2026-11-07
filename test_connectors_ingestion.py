"""Connector SDK, World Bank parsing, ingestion and migration tests.

STRUCTURAL FIXTURES: values below are arbitrary test inputs shaped like the documented World Bank
API response. They are NOT World Bank data and are never stored outside temporary test databases.
"""
from __future__ import annotations

import datetime as dt
import http.server
import json
import os
import socket
import ssl
import tempfile
import threading
import unittest
from pathlib import Path

from cryptography import x509
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import rsa
from cryptography.x509.oid import NameOID

from app import db as db_module
from app.connector_sdk import (ConnectorError, FetchPolicy, FetchResult, PinnedHttpsTransport, RawResponse, SafeFetcher,
                               SourceDescriptor, freshness, is_public_ip, parse_json_bounded, redact_url, validate_url)
from app.connector_worldbank import DESCRIPTOR, INDICATORS, WorldBankConnector, build_url, fetch_policy, parse_snapshot, Snapshot
from app.ingestion import IngestionRunner, ObservationStore
from app.migrations import (RUNTIME_GRANTS, MigrationDriftError, MigrationError, discover, migrate, runtime_grant_statements, table_names)

POLICY = FetchPolicy(allowed_hosts=frozenset({"data.example.org"}))
PUBLIC = lambda host: ["93.184.216.34"]


class FakeTransport:
    def __init__(self, *responses):
        self.responses, self.calls = list(responses), []

    def get(self, host, ip, port, target, headers, timeout, max_bytes):
        self.calls.append((host, ip, port, target))
        return self.responses.pop(0)


def ok(body=b"{}", ctype="application/json"):
    return RawResponse(200, {"content-type": ctype}, body)


class SsrfTests(unittest.TestCase):
    def test_is_public_ip(self):
        for bad in ("127.0.0.1", "10.0.0.5", "192.168.1.1", "172.16.0.1", "169.254.169.254", "::1", "fe80::1", "0.0.0.0", "::ffff:127.0.0.1", "100.64.0.1", "224.0.0.1", "not-an-ip"):
            self.assertFalse(is_public_ip(bad), bad)
        self.assertTrue(is_public_ip("93.184.216.34"))

    def test_url_validation(self):
        for url in ("http://data.example.org/x", "https://u:p@data.example.org/x", "https://evil.example.net/x", "https://data.example.org:8443/x", "ftp://data.example.org/x", "https:///x"):
            with self.assertRaises(ConnectorError, msg=url):
                validate_url(url, POLICY)
        validate_url("https://DATA.example.org/x?a=1", POLICY)

    def test_empty_allowlist_denies_everything(self):
        with self.assertRaises(ConnectorError) as c:
            validate_url("https://data.example.org/x", FetchPolicy(allowed_hosts=frozenset()))
        self.assertEqual(c.exception.code, "host_not_allowlisted")

    def test_private_or_mixed_dns_answers_rejected(self):
        for answers in (["10.0.0.1"], ["93.184.216.34", "127.0.0.1"], ["169.254.169.254"], []):
            fetcher = SafeFetcher(POLICY, resolver=lambda h, a=answers: a, transport=FakeTransport(ok()))
            with self.assertRaises(ConnectorError) as c:
                fetcher.fetch("https://data.example.org/x")
            self.assertEqual(c.exception.code, "non_public_address")

    def test_dns_rebinding_cannot_change_pinned_address(self):
        answers = [["93.184.216.34"], ["127.0.0.1"]]
        calls = []
        def resolver(host):
            calls.append(host)
            return answers[min(len(calls) - 1, 1)]
        transport = FakeTransport(ok())
        SafeFetcher(POLICY, resolver=resolver, transport=transport).fetch("https://data.example.org/x")
        self.assertEqual(len(calls), 1)                         # resolved once per hop
        self.assertEqual(transport.calls[0][1], "93.184.216.34")  # connection pinned to the validated IP

    def test_redirect_to_non_allowlisted_or_http_host_blocked(self):
        for location in ("https://evil.example.net/x", "http://data.example.org/x", "https://169.254.169.254/x"):
            transport = FakeTransport(RawResponse(302, {"location": location}, b""), ok())
            with self.assertRaises(ConnectorError):
                SafeFetcher(POLICY, resolver=PUBLIC, transport=transport).fetch("https://data.example.org/x")
            self.assertEqual(len(transport.calls), 1)  # second request never made

    def test_allowed_redirect_is_followed_and_revalidated(self):
        transport = FakeTransport(RawResponse(301, {"location": "/v2/y"}, b""), ok(b'{"a":1}'))
        result = SafeFetcher(POLICY, resolver=PUBLIC, transport=transport).fetch("https://data.example.org/x")
        self.assertEqual((result.hops, transport.calls[1][3]), (1, "/v2/y"))

    def test_redirect_loop_bounded(self):
        transport = FakeTransport(*[RawResponse(302, {"location": "/again"}, b"")] * 10)
        with self.assertRaises(ConnectorError) as c:
            SafeFetcher(POLICY, resolver=PUBLIC, transport=transport).fetch("https://data.example.org/x")
        self.assertEqual(c.exception.code, "too_many_redirects")

    def test_content_type_and_status_handling(self):
        with self.assertRaises(ConnectorError) as c:
            SafeFetcher(POLICY, resolver=PUBLIC, transport=FakeTransport(ok(b"<html>", "text/html"))).fetch("https://data.example.org/x")
        self.assertEqual(c.exception.code, "content_type_not_allowed")
        for status, retryable in ((503, True), (429, True), (404, False), (403, False)):
            with self.assertRaises(ConnectorError) as c:
                SafeFetcher(POLICY, resolver=PUBLIC, transport=FakeTransport(RawResponse(status, {}, b""))).fetch("https://data.example.org/x")
            self.assertEqual(c.exception.retryable, retryable, status)
        ok_json = SafeFetcher(POLICY, resolver=PUBLIC, transport=FakeTransport(ok(b"{}", "application/json; charset=utf-8"))).fetch("https://data.example.org/x")
        self.assertEqual(ok_json.content_type, "application/json")

    def test_secrets_redacted_from_reported_url(self):
        self.assertEqual(redact_url("https://h.example/p?api_key=SECRET&x=1&token=T"), "https://h.example/p?api_key=REDACTED&x=1&token=REDACTED")
        result = SafeFetcher(POLICY, resolver=PUBLIC, transport=FakeTransport(ok())).fetch("https://data.example.org/x?apikey=ABC")
        self.assertNotIn("ABC", result.final_url)

    def test_json_complexity_limits(self):
        with self.assertRaises(ConnectorError):
            parse_json_bounded(b"[" * 40 + b"]" * 40)
        with self.assertRaises(ConnectorError):
            parse_json_bounded(b"not json")
        with self.assertRaises(ConnectorError):
            parse_json_bounded(json.dumps(list(range(100))).encode(), max_nodes=50)
        self.assertEqual(parse_json_bounded(b'{"a":[1,2]}'), {"a": [1, 2]})


def _self_signed(dir_):
    key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    name = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, "localhost")])
    now = dt.datetime.now(dt.timezone.utc)
    cert = (x509.CertificateBuilder().subject_name(name).issuer_name(name).public_key(key.public_key()).serial_number(x509.random_serial_number())
            .not_valid_before(now - dt.timedelta(minutes=1)).not_valid_after(now + dt.timedelta(days=1))
            .add_extension(x509.SubjectAlternativeName([x509.DNSName("localhost")]), critical=False).sign(key, hashes.SHA256()))
    cert_path, key_path = Path(dir_) / "c.pem", Path(dir_) / "k.pem"
    cert_path.write_bytes(cert.public_bytes(serialization.Encoding.PEM))
    key_path.write_bytes(key.private_bytes(serialization.Encoding.PEM, serialization.PrivateFormat.TraditionalOpenSSL, serialization.NoEncryption()))
    return str(cert_path), str(key_path)


class PinnedTransportTlsTests(unittest.TestCase):
    """Real TLS handshakes against a local server (loopback is used ONLY here, bypassing the SSRF layer)."""

    @classmethod
    def setUpClass(cls):
        cls.tmp = tempfile.TemporaryDirectory()
        cls.cert, cls.key = _self_signed(cls.tmp.name)

        class Handler(http.server.BaseHTTPRequestHandler):
            def log_message(self, *a): pass
            def do_GET(self):
                if self.path == "/big":
                    body = b"x" * 5000
                elif self.path == "/redir":
                    self.send_response(302); self.send_header("Location", "/ok"); self.send_header("Content-Length", "0"); self.end_headers(); return
                else:
                    body = b'{"ok":true}'
                self.send_response(200); self.send_header("Content-Type", "application/json"); self.send_header("Content-Length", str(len(body))); self.end_headers(); self.wfile.write(body)

        cls.server = http.server.HTTPServer(("127.0.0.1", 0), Handler)
        ctx = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
        ctx.load_cert_chain(cls.cert, cls.key)
        cls.server.socket = ctx.wrap_socket(cls.server.socket, server_side=True)
        cls.port = cls.server.server_address[1]
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown(); cls.server.server_close(); cls.tmp.cleanup()

    def trusting(self):
        ctx = ssl.create_default_context(); ctx.load_verify_locations(self.cert); return ctx

    def get(self, transport, path="/ok", host="localhost", max_bytes=1000):
        return transport.get(host, "127.0.0.1", self.port, path, {}, 5.0, max_bytes)

    def test_verified_handshake_succeeds(self):
        self.assertEqual(self.get(PinnedHttpsTransport(self.trusting())).body, b'{"ok":true}')

    def test_untrusted_certificate_rejected(self):
        with self.assertRaises(ConnectorError) as c:
            self.get(PinnedHttpsTransport())  # default trust store does not know our CA
        self.assertEqual(c.exception.code, "tls_verification_failed")

    def test_hostname_mismatch_rejected_even_when_ip_is_pinned(self):
        with self.assertRaises(ConnectorError) as c:
            self.get(PinnedHttpsTransport(self.trusting()), host="other.invalid")
        self.assertEqual(c.exception.code, "tls_verification_failed")

    def test_oversize_body_rejected(self):
        with self.assertRaises(ConnectorError) as c:
            self.get(PinnedHttpsTransport(self.trusting()), "/big", max_bytes=1000)
        self.assertEqual(c.exception.code, "response_too_large")

    def test_transport_does_not_follow_redirects(self):
        self.assertEqual(self.get(PinnedHttpsTransport(self.trusting()), "/redir").status, 302)

    def test_cannot_construct_transport_with_verification_disabled(self):
        ctx = ssl.create_default_context(); ctx.check_hostname = False; ctx.verify_mode = ssl.CERT_NONE
        with self.assertRaises(ValueError):
            PinnedHttpsTransport(ctx)

    def test_connection_refused_is_retryable_network_error(self):
        s = socket.socket(); s.bind(("127.0.0.1", 0)); port = s.getsockname()[1]; s.close()
        with self.assertRaises(ConnectorError) as c:
            PinnedHttpsTransport(self.trusting()).get("localhost", "127.0.0.1", port, "/", {}, 2.0, 100)
        self.assertTrue(c.exception.retryable)


# ----------------------------------------------------------------------------- World Bank

CODE = "EG.ELC.ACCS.ZS"
COUNTRIES = ("KEN", "IND")


def row(iso="KEN", year="2020", value=50.0, code=CODE):
    return {"indicator": {"id": code, "value": "x"}, "country": {"id": iso[:2], "value": "x"}, "countryiso3code": iso, "date": year, "value": value, "unit": "", "obs_status": "", "decimal": 1}


def page(rows, pages=1):
    return [{"page": 1, "pages": pages, "per_page": 1000, "total": len(rows)}, rows]


def snap(*pages_):
    return Snapshot(list(pages_), "a" * 64, ["https://api.worldbank.org/v2/x"])


class WorldBankParsingTests(unittest.TestCase):
    def parse(self, rows, countries=COUNTRIES):
        return parse_snapshot(snap(page(rows)), CODE, countries, 2000, 2030)

    def test_valid_rows_accepted_with_estimated_class_and_pending_review(self):
        r = self.parse([row("KEN", "2019", 10.5), row("IND", "2019", 20.25)])
        self.assertEqual(len(r.accepted), 2)
        self.assertTrue(all(o.value_class == "estimated" and o.geography_level == "country" for o in r.accepted))
        self.assertTrue(all(o.validation_status == "automated_checks_passed_pending_steward_review" for o in r.accepted))

    def test_missing_value_recorded_as_missing_never_zero(self):
        o = self.parse([row("KEN", "2019", None)]).accepted[0]
        self.assertIsNone(o.value)
        self.assertEqual((o.value_key, o.validation_status), ("NA", "missing_value"))

    def test_aggregates_and_unrequested_geographies_rejected(self):
        r = self.parse([row("WLD"), row("", "2020"), row("USA")])
        self.assertEqual(r.quality["rejection_reasons"], {"geography_not_requested_or_aggregate": 3})

    def test_bad_period_value_range_indicator_and_duplicates(self):
        r = self.parse([row("KEN", "20x0"), row("KEN", "1850"), row("KEN", "2019", 140.0), row("KEN", "2019", -1.0), row("KEN", "2019", "n/a"),
                        row("KEN", "2019", True), row("KEN", "2018", 5.0, code="OTHER"), row("KEN", "2017", 5.0), row("KEN", "2017", 6.0), row("KEN", "2031", 1.0)])
        reasons = r.quality["rejection_reasons"]
        self.assertEqual(reasons["period_invalid_or_out_of_range"], 3)
        self.assertEqual(reasons["outside_plausible_range"], 2)
        self.assertEqual(reasons["non_numeric_value"], 2)
        self.assertEqual((reasons["indicator_mismatch"], reasons["duplicate_geography_period"]), (1, 1))
        self.assertEqual(len(r.accepted), 1)

    def test_non_finite_numbers_rejected(self):
        self.assertEqual(self.parse([row("KEN", "2019", float("nan")), row("KEN", "2018", float("inf"))]).quality["rejection_reasons"], {"non_numeric_value": 2})

    def test_error_envelope_and_bad_shapes_raise(self):
        with self.assertRaises(ConnectorError) as c:
            parse_snapshot(snap([{"message": [{"id": "120", "key": "Invalid value"}]}]), CODE, COUNTRIES, 2000, 2030)
        self.assertEqual(c.exception.code, "source_reported_error")
        for bad in ({"a": 1}, [], "x", [1, 2]):
            with self.assertRaises(ConnectorError):
                parse_snapshot(snap(bad), CODE, COUNTRIES, 2000, 2030)

    def test_empty_page_is_valid_and_countries_without_values_reported(self):
        r = parse_snapshot(snap([{"page": 1, "pages": 0}, None]), CODE, COUNTRIES, 2000, 2030)
        self.assertEqual(r.quality["countries_without_any_value"], ["IND", "KEN"])

    def test_quality_report_states_what_was_not_checked(self):
        q = self.parse([row()]).quality
        self.assertIn("independent_cross_validation_against_original_agency_series", q["not_checked"])

    def test_build_url_validates_inputs(self):
        self.assertIn("api.worldbank.org/v2/country/KEN;IND/indicator/EG.ELC.ACCS.ZS", build_url(CODE, COUNTRIES, 2000, 2020))
        for args in (("BAD.CODE", COUNTRIES, 2000, 2020), (CODE, ("ke",), 2000, 2020), (CODE, (), 2000, 2020), (CODE, COUNTRIES, 2020, 2000), (CODE, ("KEN/../x",), 2000, 2020)):
            with self.assertRaises(ConnectorError):
                build_url(*args)

    def test_connector_policy_pins_single_host_and_descriptor_is_honest(self):
        self.assertEqual(fetch_policy().allowed_hosts, frozenset({"api.worldbank.org"}))
        self.assertEqual(DESCRIPTOR.status, "IMPLEMENTED")  # never OPERATIONAL without live evidence
        self.assertEqual(DESCRIPTOR.licence_review_status, "PENDING_STEWARD_CONFIRMATION")

    def test_descriptor_rejects_unknown_status(self):
        with self.assertRaises(ValueError):
            SourceDescriptor(**{**DESCRIPTOR.__dict__, "status": "LIVE"})


class FakeFetcher:
    """Stands in for SafeFetcher: returns canned bodies, or raises queued ConnectorErrors."""
    def __init__(self, *items):
        self.items, self.urls = list(items), []

    def fetch(self, url):
        self.urls.append(url)
        item = self.items.pop(0)
        if isinstance(item, Exception):
            raise item
        return FetchResult(200, "application/json", json.dumps(item).encode(), url, "93.184.216.34", 0)


class IngestionTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        object.__setattr__(db_module.settings, "database_path", os.path.join(self.tmp.name, "i.sqlite3"))
        self.db = db_module.connect()
        self.sleeps = []

    def tearDown(self):
        self.db.close(); self.tmp.cleanup()

    def runner(self, *items, **kw):
        return IngestionRunner(self.db, WorldBankConnector(FakeFetcher(*items)), sleep=self.sleeps.append, audit=db_module.append_audit_event, **kw)

    def count(self, table):
        return self.db.execute(f"SELECT COUNT(*) FROM {table}").fetchone()[0]

    def test_successful_run_stores_observations_checkpoint_report_and_audit(self):
        rep = self.runner(page([row("KEN", "2019", 10.5), row("IND", "2019", None), row("WLD")])).run_worldbank(CODE, COUNTRIES, 2000, 2030)
        self.assertEqual((rep["status"], rep["records_accepted"], rep["records_rejected"], rep["records_newly_inserted"]), ("succeeded", 2, 1, 2))
        self.assertFalse(rep["raw_payload_retained"])
        self.assertEqual(self.count("observations"), 2)
        self.assertEqual(self.db.execute("SELECT last_period FROM ingestion_checkpoints").fetchone()[0], "2019")
        self.assertTrue(db_module.verify_audit_chain(self.db)["valid"])
        self.assertEqual(self.db.execute("SELECT action FROM audit_events").fetchone()[0], "ingestion.run.succeeded")

    def test_rerun_is_idempotent_and_revision_is_new_row(self):
        same = page([row("KEN", "2019", 10.5)])
        self.runner(same).run_worldbank(CODE, COUNTRIES, 2000, 2030)
        again = self.runner(same).run_worldbank(CODE, COUNTRIES, 2000, 2030)
        self.assertEqual((again["records_newly_inserted"], again["records_already_present"], self.count("observations")), (0, 1, 1))
        self.runner(page([row("KEN", "2019", 11.0)])).run_worldbank(CODE, COUNTRIES, 2000, 2030)
        self.assertEqual(self.count("observations"), 2)
        latest = ObservationStore(self.db).latest(CODE, "KEN")
        self.assertEqual([o["value"] for o in latest], [11.0])  # consumers read the latest vintage

    def test_retryable_failure_retries_with_bounded_backoff_then_succeeds(self):
        rep = self.runner(ConnectorError("http_503", retryable=True), ConnectorError("timeout", retryable=True), page([row("KEN", "2019", 1.5)])).run_worldbank(CODE, COUNTRIES, 2000, 2030)
        self.assertEqual((rep["status"], rep["attempts"], len(self.sleeps)), ("succeeded", 3, 2))
        self.assertTrue(all(0 < s <= 8 for s in self.sleeps))

    def test_final_failure_dead_letters_and_stores_nothing(self):
        rep = self.runner(*[ConnectorError("http_503", retryable=True)] * 3).run_worldbank(CODE, COUNTRIES, 2000, 2030)
        self.assertEqual((rep["status"], rep["dead_lettered"], self.count("observations")), ("failed", True, 0))
        self.assertEqual(self.db.execute("SELECT error_code, attempts FROM ingestion_dead_letters").fetchone()[:], ("http_503", 3))
        self.assertEqual(self.db.execute("SELECT status FROM ingestion_runs").fetchone()[0], "failed")

    def test_non_retryable_failure_not_retried(self):
        rep = self.runner(ConnectorError("http_404"), page([row()])).run_worldbank(CODE, COUNTRIES, 2000, 2030)
        self.assertEqual((rep["attempts"], len(self.sleeps)), (1, 0))

    def test_source_error_envelope_fails_run_without_partial_rows(self):
        rep = self.runner([{"message": [{"id": "120"}]}]).run_worldbank(CODE, COUNTRIES, 2000, 2030)
        self.assertEqual((rep["status"], rep["error_code"], self.count("observations")), ("failed", "source_reported_error", 0))

    def test_pagination_collects_all_pages_with_limit(self):
        p1, p2 = page([row("KEN", "2019", 1.0)], pages=2), page([row("IND", "2019", 2.0)], pages=2)
        rep = self.runner(p1, p2).run_worldbank(CODE, COUNTRIES, 2000, 2030)
        self.assertEqual(rep["records_accepted"], 2)
        with self.assertRaises(ConnectorError) as c:
            WorldBankConnector(FakeFetcher(*[page([], pages=99)] * 6)).fetch(CODE, COUNTRIES, 2000, 2030)
        self.assertEqual(c.exception.code, "pagination_limit_exceeded")

    def test_freshness_alerts(self):
        r = self.runner()
        self.assertEqual(r.freshness()["state"], "never_ingested")
        self.runner(page([row("KEN", "2019", 1.0)])).run_worldbank(CODE, COUNTRIES, 2000, 2030)
        self.assertEqual(self.runner().freshness()["state"], "fresh")
        far = dt.datetime.now(dt.timezone.utc) + dt.timedelta(days=800)
        self.assertEqual(self.runner().freshness(far)["state"], "stale")


class MigrationTests(unittest.TestCase):
    def test_versions_contiguous_and_dialects_define_same_tables_and_versions(self):
        pg, lite = discover("postgres"), discover("sqlite")
        self.assertEqual([m.version for m in pg], [m.version for m in lite])
        self.assertEqual([m.name for m in pg], [m.name for m in lite])
        self.assertEqual(set().union(*(table_names(m.sql) for m in pg)), set().union(*(table_names(m.sql) for m in lite)))

    def test_every_table_has_an_explicit_runtime_grant(self):
        created = set().union(*(table_names(m.sql) for m in discover("postgres"))) | {"schema_migrations"}
        granted = {t for tables in RUNTIME_GRANTS.values() for t in tables}
        self.assertEqual(created, granted)

    def test_audit_and_review_tables_never_granted_update_or_delete(self):
        for privileges, tables in RUNTIME_GRANTS.items():
            if {"audit_events", "community_report_reviews", "observations"} & set(tables):
                self.assertNotIn("UPDATE", privileges); self.assertNotIn("DELETE", privileges)

    def test_grants_contain_no_ddl_or_blanket_privileges(self):
        text = "\n".join(runtime_grant_statements("ikosa_app"))
        for forbidden in ("CREATE", "ALL PRIVILEGES", "SUPERUSER", "DEFAULT PRIVILEGES", "TRUNCATE"):
            self.assertNotIn(forbidden, text)
        with self.assertRaises(MigrationError):
            runtime_grant_statements("x; DROP TABLE users")

    def test_postgres_sql_has_audit_guards_and_no_postgis(self):
        sql = "\n".join(m.sql for m in discover("postgres"))
        for needle in ("audit_events_no_update", "audit_events_no_truncate", "audit_events_previous_hash_key", "BEFORE TRUNCATE", "REVOKE UPDATE, DELETE, TRUNCATE"):
            self.assertIn(needle, sql)
        self.assertNotIn("create extension", sql.lower())  # PostGIS only when spatial geometry is actually used

    def test_runner_applies_is_idempotent_and_detects_drift(self):
        import shutil, sqlite3
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp) / "m"; shutil.copytree(Path(db_module.__file__).parent.parent / "migrations", root)
            conn = sqlite3.connect(Path(tmp) / "d.sqlite3", isolation_level=None)
            self.assertEqual(migrate(conn, "sqlite", root=root), [1, 2, 3])
            self.assertEqual(migrate(conn, "sqlite", root=root), [])
            (root / "sqlite" / "0003_ingestion_observations_workflows.sql").write_text("-- tampered\nSELECT 1;\n")
            with self.assertRaises(MigrationDriftError):
                migrate(conn, "sqlite", root=root)

    def test_failed_migration_rolls_back_completely(self):
        import sqlite3
        with tempfile.TemporaryDirectory() as tmp:
            (Path(tmp) / "sqlite").mkdir()
            (Path(tmp) / "sqlite" / "0001_bad.sql").write_text("CREATE TABLE t1 (a INTEGER);\nINSERT INTO nope VALUES (1);\n")
            conn = sqlite3.connect(Path(tmp) / "d.sqlite3", isolation_level=None)
            with self.assertRaises(sqlite3.OperationalError):
                migrate(conn, "sqlite", root=Path(tmp))
            tables = {r[0] for r in conn.execute("SELECT name FROM sqlite_master WHERE type='table'")}
            self.assertNotIn("t1", tables)
            self.assertEqual(conn.execute("SELECT COUNT(*) FROM schema_migrations").fetchone()[0], 0)

    def test_database_newer_than_code_refused(self):
        import sqlite3
        conn = sqlite3.connect(":memory:", isolation_level=None)
        migrate(conn, "sqlite")
        conn.execute("INSERT INTO schema_migrations(version, applied_at, name, checksum) VALUES(99,'x','future','c')")
        with self.assertRaises(MigrationError):
            migrate(conn, "sqlite")

    def test_audit_chain_cannot_fork_and_rows_are_immutable_in_sqlite_adapter(self):
        with tempfile.TemporaryDirectory() as tmp:
            object.__setattr__(db_module.settings, "database_path", os.path.join(tmp, "a.sqlite3"))
            c = db_module.connect()
            first = db_module.append_audit_event(c, actor="a", action="x", resource_type="t", resource_id="1", payload={})
            import sqlite3
            with self.assertRaises(sqlite3.IntegrityError):  # second event claiming the same predecessor
                c.execute("INSERT INTO audit_events(event_id,occurred_at,actor_subject,action,resource_type,resource_id,payload_json,previous_hash,event_hash) VALUES('e2','t','a','x','t','2','{}','GENESIS','h2')")
            with self.assertRaises(sqlite3.DatabaseError):
                c.execute("UPDATE audit_events SET action='x2'")
            c.close()


@unittest.skipUnless(os.getenv("IKOSA_TEST_POSTGRES_URL"), "PostgreSQL integration tests run in CI against a service container (set IKOSA_TEST_POSTGRES_URL)")
class PostgresIntegrationTests(unittest.TestCase):
    def test_migrations_apply_grants_and_runtime_role_is_least_privilege(self):
        import psycopg
        dsn = os.environ["IKOSA_TEST_POSTGRES_URL"]
        with psycopg.connect(dsn, autocommit=True) as conn:
            conn.execute("DROP SCHEMA public CASCADE"); conn.execute("CREATE SCHEMA public")
            self.assertEqual(migrate(conn, "postgres"), [1, 2, 3])
            self.assertEqual(migrate(conn, "postgres"), [])
            conn.execute("DO $$ BEGIN IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname='ikosa_app_test') THEN CREATE ROLE ikosa_app_test NOLOGIN; END IF; END $$")
            for stmt in runtime_grant_statements("ikosa_app_test"):
                conn.execute(stmt)
            conn.execute("INSERT INTO audit_events(event_id,occurred_at,actor_subject,action,resource_type,resource_id,payload_json,previous_hash,event_hash) VALUES('e1','t','a','x','t','1','{}','GENESIS','h1')")
            for sql in ("UPDATE audit_events SET action='y'", "DELETE FROM audit_events", "TRUNCATE audit_events"):
                with self.assertRaises(psycopg.Error):
                    conn.execute(sql)
            with self.assertRaises(psycopg.errors.UniqueViolation):
                conn.execute("INSERT INTO audit_events(event_id,occurred_at,actor_subject,action,resource_type,resource_id,payload_json,previous_hash,event_hash) VALUES('e2','t','a','x','t','2','{}','GENESIS','h2')")
            conn.execute("SET ROLE ikosa_app_test")
            with self.assertRaises(psycopg.errors.InsufficientPrivilege):
                conn.execute("CREATE TABLE ddl_attempt (a int)")
            with self.assertRaises(psycopg.errors.InsufficientPrivilege):
                conn.execute("DELETE FROM audit_events")
            conn.execute("SELECT COUNT(*) FROM audit_events")
            conn.execute("RESET ROLE")


if __name__ == "__main__":
    unittest.main()
