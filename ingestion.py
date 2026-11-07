"""Idempotent, checkpointed ingestion of reviewed connectors into the observations store.

Guarantees
----------
* Idempotent: re-ingesting identical values inserts nothing (unique natural key + value).
  A revised value from the source is inserted as a NEW row, preserving lineage; consumers
  read the latest retrieval.
* Atomic: parse + insert happen in one transaction; a failed run leaves no partial rows.
* Retries are bounded, only for connector errors marked retryable, with capped backoff.
* After final failure a dead-letter record is written and the run is marked failed.
* Missing values are stored as missing; nothing is imputed, interpolated or up-sampled.
* The raw payload is NOT retained (licence/retention not yet confirmed); only its SHA-256
  checksum and the authorised derived observations are stored.
"""
from __future__ import annotations

import json
import time
from dataclasses import asdict
from datetime import datetime, timezone
from typing import Any, Callable
from uuid import uuid4

from .connector_sdk import ConnectorError, SourceDescriptor, freshness
from .connector_worldbank import DEFAULT_COUNTRIES, DESCRIPTOR, INDICATORS, ObservationRecord, WorldBankConnector, parse_snapshot


def _now() -> str:
    return datetime.now(timezone.utc).isoformat()


class ObservationStore:
    """SQL access for observations. Works with the SQLite adapter and PostgresCompat ('?' placeholders)."""

    def __init__(self, db: Any) -> None:
        self._db = db

    def insert_many(self, records: list[ObservationRecord], *, retrieved_at: str, snapshot_sha256: str, run_id: str) -> int:
        inserted = 0
        for r in records:
            cursor = self._db.execute(
                "INSERT INTO observations(source_id,series_code,geography_id,geography_level,period,value,value_key,unit,value_class,validation_status,retrieved_at,snapshot_sha256,run_id) "
                "VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(source_id,series_code,geography_id,period,value_key) DO NOTHING",
                (r.source_id, r.series_code, r.geography_id, r.geography_level, r.period, r.value, r.value_key, r.unit, r.value_class, r.validation_status, retrieved_at, snapshot_sha256, run_id),
            )
            inserted += cursor.rowcount if cursor.rowcount and cursor.rowcount > 0 else 0
        return inserted

    def latest(self, series_code: str, geography_id: str) -> list[dict[str, Any]]:
        rows = self._db.execute(
            "SELECT o.* FROM observations o WHERE o.series_code=? AND o.geography_id=? AND o.observation_id = ("
            "SELECT MAX(i.observation_id) FROM observations i WHERE i.source_id=o.source_id AND i.series_code=o.series_code "
            "AND i.geography_id=o.geography_id AND i.period=o.period) ORDER BY o.period", (series_code, geography_id)).fetchall()
        return [dict(row) for row in rows]


class IngestionRunner:
    def __init__(self, db: Any, connector: WorldBankConnector, *, max_attempts: int = 3, sleep: Callable[[float], None] = time.sleep, audit: Callable[..., Any] | None = None) -> None:
        self._db, self._connector, self._max_attempts, self._sleep, self._audit = db, connector, max_attempts, sleep, audit

    def run_worldbank(self, indicator: str, countries: tuple[str, ...] = DEFAULT_COUNTRIES, start_year: int = 2000, end_year: int | None = None, *, actor: str = "system") -> dict[str, Any]:
        end_year = end_year or datetime.now(timezone.utc).year
        scope_key = f"{indicator}:{','.join(sorted(countries))}"
        run_id, started = str(uuid4()), _now()
        self._db.execute("INSERT INTO ingestion_runs(run_id,source_id,started_at,status,attempts) VALUES(?,?,?,?,0)", (run_id, DESCRIPTOR.source_id, started, "running"))
        attempts, last_error = 0, None
        snapshot = None
        while attempts < self._max_attempts:
            attempts += 1
            try:
                snapshot = self._connector.fetch(indicator, countries, start_year, end_year)
                parsed = parse_snapshot(snapshot, indicator, countries, start_year, end_year)
                break
            except ConnectorError as exc:
                last_error = exc
                if not exc.retryable or attempts >= self._max_attempts:
                    return self._fail(run_id, scope_key, attempts, exc, started)
                self._sleep(min(8.0, 0.5 * 2 ** (attempts - 1)))
        else:  # pragma: no cover - loop always breaks or returns
            return self._fail(run_id, scope_key, attempts, last_error or ConnectorError("unknown"), started)

        retrieved_at = _now()
        self._db.execute("BEGIN IMMEDIATE")
        try:
            inserted = ObservationStore(self._db).insert_many(parsed.accepted, retrieved_at=retrieved_at, snapshot_sha256=snapshot.sha256, run_id=run_id)
            periods = [r.period for r in parsed.accepted if r.value is not None]
            if periods:
                self._db.execute(
                    "INSERT INTO ingestion_checkpoints(source_id,scope_key,last_period,updated_at) VALUES(?,?,?,?) "
                    "ON CONFLICT(source_id,scope_key) DO UPDATE SET last_period=excluded.last_period, updated_at=excluded.updated_at",
                    (DESCRIPTOR.source_id, scope_key, max(periods), retrieved_at))
            report = {
                "run_id": run_id, "source": _descriptor_summary(DESCRIPTOR), "indicator": indicator, "indicator_name": INDICATORS[indicator].name,
                "request": {"countries": list(countries), "start_year": start_year, "end_year": end_year}, "attempts": attempts,
                "retrieved_at": retrieved_at, "snapshot_sha256": snapshot.sha256, "source_urls_redacted": snapshot.urls,
                "records_accepted": len(parsed.accepted), "records_newly_inserted": inserted, "records_already_present": len(parsed.accepted) - inserted,
                "records_rejected": len(parsed.rejected), "rejected_sample": parsed.rejected[:20], "quality": parsed.quality,
                "raw_payload_retained": False, "retention_note": "Raw snapshot not stored: licence/retention terms unconfirmed; checksum + derived observations only.",
                "status": "succeeded", "claim_limits": ["Ingestion success does not validate the underlying estimates.", "National figures must not be used to infer sub-national conditions."],
            }
            self._db.execute("UPDATE ingestion_runs SET finished_at=?, status='succeeded', attempts=?, records_accepted=?, records_rejected=?, snapshot_sha256=?, report_json=? WHERE run_id=?",
                             (retrieved_at, attempts, len(parsed.accepted), len(parsed.rejected), snapshot.sha256, json.dumps(report, sort_keys=True), run_id))
            if self._audit:
                self._audit(self._db, actor=actor, action="ingestion.run.succeeded", resource_type="ingestion_run", resource_id=run_id,
                            payload={"source_id": DESCRIPTOR.source_id, "indicator": indicator, "accepted": len(parsed.accepted), "inserted": inserted, "rejected": len(parsed.rejected), "snapshot_sha256": snapshot.sha256})
            self._db.execute("COMMIT")
        except Exception:
            self._db.execute("ROLLBACK")
            raise
        return report

    def _fail(self, run_id: str, scope_key: str, attempts: int, exc: ConnectorError, started: str) -> dict[str, Any]:
        finished = _now()
        self._db.execute("INSERT INTO ingestion_dead_letters(dead_letter_id,run_id,source_id,scope_key,failed_at,attempts,error_code,error_detail) VALUES(?,?,?,?,?,?,?,?)",
                         (str(uuid4()), run_id, DESCRIPTOR.source_id, scope_key, finished, attempts, exc.code, str(exc)[:500]))
        self._db.execute("UPDATE ingestion_runs SET finished_at=?, status='failed', attempts=?, error_code=? WHERE run_id=?", (finished, attempts, exc.code, run_id))
        return {"run_id": run_id, "status": "failed", "error_code": exc.code, "attempts": attempts, "dead_lettered": True, "records_accepted": 0,
                "note": "No observations were stored for this run."}

    def freshness(self, now: datetime | None = None) -> dict[str, Any]:
        row = self._db.execute("SELECT MAX(finished_at) AS last_ok FROM ingestion_runs WHERE source_id=? AND status='succeeded'", (DESCRIPTOR.source_id,)).fetchone()
        last = row["last_ok"] if row is not None else None
        return freshness(DESCRIPTOR, last, now)


def _descriptor_summary(d: SourceDescriptor) -> dict[str, Any]:
    return {k: v for k, v in d.as_dict().items() if k in {"source_id", "name", "owner", "canonical_url", "licence", "licence_review_status", "geographic_coverage", "temporal_coverage", "status", "validation_status"}}
