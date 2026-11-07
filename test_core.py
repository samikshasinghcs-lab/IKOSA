import hashlib
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from app import db as db_module
from app.finance import detect_financial_flags
from app.schemas import GroundedQuestion


class CoreTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.old_path = db_module.settings.database_path
        object.__setattr__(db_module.settings, "database_path", str(Path(self.temp.name) / "ikosa-test.sqlite3"))

    def tearDown(self):
        object.__setattr__(db_module.settings, "database_path", self.old_path)
        self.temp.cleanup()

    def test_audit_chain_valid_and_append_only(self):
        conn = db_module.connect()
        event = db_module.append_audit_event(conn, actor="tester", action="test.created", resource_type="test", resource_id="1", payload={"safe": True})
        self.assertEqual(len(event["event_hash"]), 64)
        self.assertTrue(db_module.verify_audit_chain(conn)["valid"])
        with self.assertRaises(Exception):
            conn.execute("UPDATE audit_events SET action='rewritten' WHERE event_id=?", (event["event_id"],))
        with self.assertRaises(Exception):
            conn.execute("DELETE FROM audit_events WHERE event_id=?", (event["event_id"],))
        conn.close()

    def test_financial_flags_are_cautious(self):
        rows = [
            {"record_id": "a", "invoice_id": "INV-1", "amount": "120", "approved_amount": "100", "currency": "EUR", "price_year": 2025, "payment_status": "paid"},
            {"record_id": "b", "invoice_id": "INV-1", "amount": "80", "approved_amount": "100", "currency": "EUR", "price_year": 2025, "payment_status": "pending", "delivery_reference": "DEL-2"},
        ]
        flags = detect_financial_flags(rows)
        categories = {flag["category"] for flag in flags}
        self.assertIn("possible_duplicate_invoice", categories)
        self.assertIn("amount_exceeds_recorded_approval", categories)
        self.assertIn("payment_without_delivery_reference", categories)
        self.assertTrue(all("corrupt" not in flag["category"] for flag in flags))

    def test_financial_invalid_amount_does_not_crash(self):
        self.assertEqual(detect_financial_flags([{"record_id": "x", "amount": "unknown", "approved_amount": "10"}]), [])

    def test_grounded_question_requires_evidence(self):
        with self.assertRaises(Exception):
            GroundedQuestion(question="What is happening?", evidence=[])

    def test_evidence_declared_as_personal_data_is_rejected(self):
        with self.assertRaises(Exception):
            GroundedQuestion(question="What is happening?", evidence=[{"source_id": "s1", "excerpt": "redacted excerpt", "contains_personal_data": True}])

    def test_internal_evidence_is_rejected_by_default(self):
        with self.assertRaises(Exception):
            GroundedQuestion(question="What is happening?", evidence=[{"source_id": "s1", "excerpt": "internal note", "classification": "internal"}])

    def test_audit_chain_detects_tampering(self):
        conn = db_module.connect()
        event = db_module.append_audit_event(conn, actor="tester", action="x", resource_type="x", resource_id="x", payload={})
        # Disable the trigger only in this isolated test to simulate offline database tampering.
        conn.execute("DROP TRIGGER audit_events_no_update")
        conn.execute("UPDATE audit_events SET payload_json=? WHERE event_id=?", ('{"tampered":true}', event["event_id"]))
        result = db_module.verify_audit_chain(conn)
        self.assertFalse(result["valid"])
        conn.close()


class ApiWorkflowTests(unittest.TestCase):
    def setUp(self):
        from app.config import settings
        from app.main import app
        from fastapi.testclient import TestClient
        self.settings = settings
        self.old = {key: getattr(settings, key) for key in ("database_path", "auth_mode", "dev_token", "llm_base_url", "llm_model")}
        self.temp = tempfile.TemporaryDirectory()
        object.__setattr__(settings, "database_path", str(Path(self.temp.name) / "api-test.sqlite3"))
        object.__setattr__(settings, "auth_mode", "development")
        object.__setattr__(settings, "dev_token", "test-only-secret-token")
        object.__setattr__(settings, "llm_base_url", "")
        object.__setattr__(settings, "llm_model", "")
        self.client = TestClient(app)
        self.headers = {"Authorization": "Bearer test-only-secret-token"}

    def tearDown(self):
        for key, value in self.old.items():
            object.__setattr__(self.settings, key, value)
        self.temp.cleanup()

    def test_community_report_is_unverified_and_not_public(self):
        response = self.client.post("/v1/community/reports", headers=self.headers, json={
            "category": "water_quality",
            "description": "Residents report unusual colour and odour in a local water source.",
            "location_generalised": "Community zone A",
            "language": "en",
            "consent_record": "Submission consent recorded for service follow-up.",
        })
        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.json()["status"], "received_unverified")
        public = self.client.get("/v1/community/reports/public")
        self.assertEqual(public.status_code, 200)
        self.assertEqual(public.json()["count"], 0)
        restricted = self.client.get("/v1/community/reports/restricted", headers=self.headers)
        self.assertEqual(restricted.status_code, 200)
        self.assertEqual(restricted.json()["count"], 1)
        self.assertNotIn("reporter_reference", str(restricted.json()))

    def test_cross_segment_workflow_is_audited_plan_not_fake_execution(self):
        response = self.client.post("/v1/orchestration/workflow", headers=self.headers, json={
            "workflow_id": "wf-test-1", "geography_id": "geo-test",
            "input_references": ["dataset-test-1"], "requested_segments": [1, 2, 3, 14, 16, 20]
        })
        self.assertEqual(response.status_code, 200)
        body = response.json()
        self.assertEqual(body["execution_status"], "plan_created_not_executed")
        self.assertIsNone(body["outputs"])
        self.assertEqual(len(body["requested_segments"]), 6)

    def test_ai_endpoint_fails_closed_without_provider(self):
        response = self.client.post("/v1/ai/grounded-answer", headers=self.headers, json={
            "question": "What does the evidence indicate?",
            "evidence": [{"source_id": "source-1", "excerpt": "A validated sample record.", "validation_status": "validated"}],
            "language": "en"
        })
        self.assertEqual(response.status_code, 503)
        self.assertIn("not configured", response.json()["detail"])

    def test_scenario_endpoint_does_not_fabricate_outputs(self):
        response = self.client.post("/v1/scenarios/execute", headers=self.headers, json={
            "scenario_id": "drought-demo", "geography_id": "geo-unknown", "horizon_days": 90,
            "validated_input_ids": []
        })
        self.assertEqual(response.status_code, 422)
        self.assertEqual(response.json()["status"], "rejected_insufficient_operational_model")
        self.assertIsNone(response.json()["result"])


if __name__ == "__main__":
    unittest.main()

class ExtendedIntelligenceTests(unittest.TestCase):
    def test_thresholded_aggregate_suppresses_small_groups(self):
        from app.privacy import thresholded_aggregate
        rows = [{"region": "large", "value": 2, "person": "p1"}, {"region": "large", "value": 3, "person": "p2"}, {"region": "small", "value": 9, "person": "p3"}]
        result = thresholded_aggregate(rows, group_field="region", value_field="value", unit_id_field="person", minimum_group_size=2)
        self.assertEqual(result["groups"], [{"group": "large", "distinct_units": 2, "record_count": 2, "sum_of_unit_means": 5.0}])
        self.assertEqual(result["suppressed_group_count"], 1)
        self.assertFalse(result["differential_privacy"])

    def test_pareto_frontier_preserves_tradeoffs_and_hard_constraints(self):
        from app.optimization import pareto_frontier
        result = pareto_frontier([
            {"id": "a", "cost": 10, "benefit": 5, "legal_gate": True},
            {"id": "b", "cost": 15, "benefit": 9, "legal_gate": True},
            {"id": "c", "cost": 5, "benefit": 2, "legal_gate": False},
            {"id": "d", "cost": 20, "benefit": 3, "legal_gate": True},
        ], {"cost": "min", "benefit": "max"}, {"legal_gate": {"allowed": [True]}})
        self.assertEqual({row["id"] for row in result["frontier"]}, {"a", "b"})
        self.assertEqual(result["excluded_infeasible"], 1)

    def test_pareto_forbids_rights_and_privacy_tradeoffs(self):
        from app.optimization import pareto_frontier
        with self.assertRaises(ValueError):
            pareto_frontier([{"privacy": 1}], {"privacy": "max"})

    def test_difference_in_differences_is_not_causal_claim(self):
        from app.impact import difference_in_differences
        result = difference_in_differences({
            "treatment_before": 10, "treatment_after": 15,
            "comparison_before": 8, "comparison_after": 10,
            "outcome_name": "water_access", "unit": "percentage_points",
            "assumptions_assessed": {"parallel_trends": True, "major_confounders_reviewed": True}
        })
        self.assertEqual(result["difference_in_differences"], 3)
        self.assertEqual(result["causal_interpretation"], "not_established")

    def test_source_registry_never_claims_operational_connector(self):
        from app.source_registry import validate_source_metadata
        item = validate_source_metadata({
            "source_id": "source-1", "name": "Example source", "owner": "Example owner",
            "licence": "Review required", "coverage_level": "national", "geographies": ["geo-1"],
            "temporal_coverage": "2020-2025", "retrieval_method": "manual"
        })
        self.assertEqual(item["operational_status"], "metadata_registered_connector_not_verified")


class ExtendedApiTests(unittest.TestCase):
    def setUp(self):
        from app.config import settings
        from app.main import app
        from fastapi.testclient import TestClient
        self.settings = settings
        self.old = {key: getattr(settings, key) for key in ("database_path", "auth_mode", "dev_token")}
        self.temp = tempfile.TemporaryDirectory()
        object.__setattr__(settings, "database_path", str(Path(self.temp.name) / "api-test.sqlite3"))
        object.__setattr__(settings, "auth_mode", "development")
        object.__setattr__(settings, "dev_token", "test-only-secret-token")
        self.client = TestClient(app)
        self.headers = {"Authorization": "Bearer test-only-secret-token"}

    def tearDown(self):
        for key, value in self.old.items():
            object.__setattr__(self.settings, key, value)
        self.temp.cleanup()

    def test_privacy_aggregate_endpoint_requires_auth_and_suppresses(self):
        payload = {"rows": [{"g": "a", "v": 1, "unit": "u1"}, {"g": "a", "v": 2, "unit": "u2"}, {"g": "b", "v": 9, "unit": "u3"}], "group_field": "g", "value_field": "v", "unit_id_field": "unit", "minimum_group_size": 2}
        self.assertEqual(self.client.post("/v1/privacy/aggregate", json=payload).status_code, 401)
        response = self.client.post("/v1/privacy/aggregate", headers=self.headers, json=payload)
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["suppressed_group_count"], 1)

    def test_pareto_api_returns_non_dominated_options(self):
        response = self.client.post("/v1/interventions/pareto", headers=self.headers, json={
            "options": [{"id": "x", "cost": 2, "benefit": 5}, {"id": "y", "cost": 3, "benefit": 8}],
            "objectives": {"cost": "min", "benefit": "max"}, "hard_constraints": {}
        })
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.json()["frontier"]), 2)

    def test_impact_api_disclaims_causality(self):
        response = self.client.post("/v1/impact/difference-in-differences", headers=self.headers, json={
            "treatment_before": 2, "treatment_after": 5, "comparison_before": 1, "comparison_after": 2,
            "outcome_name": "indicator", "unit": "points", "assumptions_assessed": {}
        })
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.json()["causal_interpretation"], "not_established")

    def test_data_source_registry_is_metadata_not_connector_claim(self):
        response = self.client.post("/v1/data-sources", headers=self.headers, json={
            "source_id": "registry-test", "name": "Test source", "owner": "Test owner", "licence": "To be reviewed",
            "coverage_level": "global", "geographies": ["declared-global"], "temporal_coverage": "unknown", "retrieval_method": "manual"
        })
        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.json()["data"]["operational_status"], "metadata_registered_connector_not_verified")

    def test_community_review_requires_valid_transition_and_is_audited(self):
        created = self.client.post("/v1/community/reports", headers=self.headers, json={
            "category": "water_quality", "description": "Community members report a change in water quality.",
            "location_generalised": "local area", "language": "en", "consent_record": "Consent for report handling recorded."
        })
        report_id = created.json()["report_id"]
        invalid = self.client.post(f"/v1/community/reports/{report_id}/review", headers=self.headers, json={"new_status": "verified_public", "reason": "Insufficient review"})
        self.assertEqual(invalid.status_code, 409)
        first = self.client.post(f"/v1/community/reports/{report_id}/review", headers=self.headers, json={"new_status": "under_review", "reason": "Initial triage completed by authorised reviewer."})
        self.assertEqual(first.status_code, 200)
        second = self.client.post(f"/v1/community/reports/{report_id}/review", headers=self.headers, json={"new_status": "verified_restricted", "reason": "Supporting evidence was reviewed by an authorised reviewer."})
        self.assertEqual(second.status_code, 200)
        public = self.client.get("/v1/community/reports/public")
        self.assertEqual(public.json()["count"], 0)
        from app.db import connect, verify_audit_chain
        db = connect()
        try:
            self.assertTrue(verify_audit_chain(db)["valid"])
            self.assertEqual(db.execute("SELECT COUNT(*) FROM community_report_reviews").fetchone()[0], 2)
        finally:
            db.close()

class LLMProviderAdapterTests(unittest.IsolatedAsyncioTestCase):
    async def test_configured_provider_request_is_grounded_and_citations_are_checked(self):
        from app.config import settings
        from app.llm import answer_grounded
        old = {key: getattr(settings, key) for key in ("llm_base_url", "llm_model", "llm_api_key", "llm_timeout_seconds")}
        object.__setattr__(settings, "llm_base_url", "https://llm.example.test/v1")
        object.__setattr__(settings, "llm_model", "test-model")
        object.__setattr__(settings, "llm_api_key", "test-secret")
        object.__setattr__(settings, "llm_timeout_seconds", 2)

        class FakeResponse:
            def raise_for_status(self):
                return None
            def json(self):
                return {"choices": [{"message": {"content": "The supplied record reports a decline [source:SRC-1]."}}]}

        class FakeClient:
            def __init__(self, *args, **kwargs):
                self.timeout = kwargs.get("timeout")
            async def __aenter__(self):
                return self
            async def __aexit__(self, *args):
                return False
            async def post(self, url, headers, json):
                self.url = url
                self.headers = headers
                self.payload = json
                return FakeResponse()

        try:
            question = GroundedQuestion(question="What does this evidence indicate?", evidence=[{"source_id": "SRC-1", "excerpt": "A measured decline was reported."}])
            with patch("app.llm.httpx.AsyncClient", FakeClient):
                result = await answer_grounded(question)
            self.assertIn("[source:SRC-1]", result["answer"])
            self.assertEqual(result["cited_source_ids"], ["SRC-1"])
            self.assertEqual(result["model"], "test-model")
        finally:
            for key, value in old.items():
                object.__setattr__(settings, key, value)

    async def test_provider_invented_citation_is_rejected(self):
        from fastapi import HTTPException
        from app.config import settings
        from app.llm import answer_grounded
        old = {key: getattr(settings, key) for key in ("llm_base_url", "llm_model", "llm_api_key")}
        object.__setattr__(settings, "llm_base_url", "https://llm.example.test/v1")
        object.__setattr__(settings, "llm_model", "test-model")
        object.__setattr__(settings, "llm_api_key", "test-secret")

        class FakeResponse:
            def raise_for_status(self):
                return None
            def json(self):
                return {"choices": [{"message": {"content": "Unsupported claim [source:INVENTED]."}}]}
        class FakeClient:
            def __init__(self, *args, **kwargs): pass
            async def __aenter__(self): return self
            async def __aexit__(self, *args): return False
            async def post(self, *args, **kwargs): return FakeResponse()
        try:
            question = GroundedQuestion(question="What does this evidence indicate?", evidence=[{"source_id": "SRC-1", "excerpt": "A measured decline was reported."}])
            with patch("app.llm.httpx.AsyncClient", FakeClient):
                with self.assertRaises(HTTPException) as caught:
                    await answer_grounded(question)
            self.assertEqual(caught.exception.status_code, 502)
        finally:
            for key, value in old.items():
                object.__setattr__(settings, key, value)
