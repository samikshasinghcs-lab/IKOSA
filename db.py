from __future__ import annotations

import hashlib
import json
import sqlite3
import re
from datetime import datetime, timezone
from pathlib import Path
from typing import Any
from uuid import uuid4

from .config import settings

from .migrations import discover, migrate

# Single source of truth: the versioned migration files. These constants exist for tooling/tests.
MIGRATION = "\n".join(m.sql for m in discover("sqlite"))
POSTGRES_MIGRATION = "\n".join(m.sql for m in discover("postgres"))
_AUDIT_CHAIN_LOCK = 7203114  # PostgreSQL advisory lock serialising audit-chain appends

_SQLITE_MIGRATED: set[str] = set()


class PostgresCompat:
    """Small DB-API compatibility adapter for existing parameterised queries."""
    dialect = "postgres"

    def __init__(self, conn): self._conn = conn
    @property
    def in_transaction(self): return self._conn.info.transaction_status.name != "IDLE"
    def execute(self, sql, params=()):
        sql = sql.replace("BEGIN IMMEDIATE", "BEGIN")
        sql = re.sub(r"\?", "%s", sql)
        return self._conn.execute(sql, params)
    def close(self): self._conn.close()


def _is_postgres(db) -> bool:
    return isinstance(db, PostgresCompat)


def connect():
    if settings.database_url:
        try:
            import psycopg
            from psycopg.rows import dict_row
        except ImportError as exc:
            raise RuntimeError("PostgreSQL configured but psycopg is not installed") from exc
        # Runtime connections NEVER perform DDL. Schema changes are applied by the separately
        # credentialed migration command (python -m app.migrate) before workers start.
        raw = psycopg.connect(settings.database_url, row_factory=dict_row, autocommit=True, connect_timeout=10,
                              application_name="ikosa-ai-gateway", options="-c statement_timeout=30000 -c idle_in_transaction_session_timeout=30000")
        return PostgresCompat(raw)
    # SQLite: explicitly a LOCAL DEVELOPMENT / TEST adapter, never the production default.
    settings.ensure_database_directory()
    path = str(Path(settings.database_path).expanduser().resolve())
    db = sqlite3.connect(path, timeout=10, isolation_level=None)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys=ON")
    db.execute("PRAGMA journal_mode=WAL")
    if path not in _SQLITE_MIGRATED or not Path(path).exists():
        migrate(db, "sqlite")
        _SQLITE_MIGRATED.add(path)
    return db


def canonical_json(value: Any) -> str:
    return json.dumps(value, sort_keys=True, separators=(",", ":"), ensure_ascii=False)


def append_audit_event(db: sqlite3.Connection, *, actor: str, action: str, resource_type: str, resource_id: str, payload: dict[str, Any]) -> dict[str, Any]:
    owns_transaction = not db.in_transaction
    if owns_transaction:
        db.execute("BEGIN IMMEDIATE")
    try:
        if _is_postgres(db):
            # Serialise appends so two writers cannot read the same head and fork the chain.
            db.execute("SELECT pg_advisory_xact_lock(%s)" % _AUDIT_CHAIN_LOCK)
        previous = db.execute("SELECT event_hash FROM audit_events ORDER BY sequence DESC LIMIT 1").fetchone()
        previous_hash = previous["event_hash"] if previous else "GENESIS"
        event = {
            "event_id": str(uuid4()),
            "occurred_at": datetime.now(timezone.utc).isoformat(),
            "actor_subject": actor,
            "action": action,
            "resource_type": resource_type,
            "resource_id": resource_id,
            "payload": payload,
            "previous_hash": previous_hash,
        }
        digest = hashlib.sha256(canonical_json(event).encode("utf-8")).hexdigest()
        db.execute(
            "INSERT INTO audit_events(event_id, occurred_at, actor_subject, action, resource_type, resource_id, payload_json, previous_hash, event_hash) VALUES(?,?,?,?,?,?,?,?,?)",
            (event["event_id"], event["occurred_at"], actor, action, resource_type, resource_id, canonical_json(payload), previous_hash, digest),
        )
        if owns_transaction:
            db.execute("COMMIT")
        return {**event, "event_hash": digest}
    except Exception:
        if owns_transaction and db.in_transaction:
            db.execute("ROLLBACK")
        raise


def verify_audit_chain(db: sqlite3.Connection) -> dict[str, Any]:
    rows = db.execute("SELECT * FROM audit_events ORDER BY sequence ASC").fetchall()
    previous = "GENESIS"
    for row in rows:
        event = {
            "event_id": row["event_id"],
            "occurred_at": row["occurred_at"],
            "actor_subject": row["actor_subject"],
            "action": row["action"],
            "resource_type": row["resource_type"],
            "resource_id": row["resource_id"],
            "payload": json.loads(row["payload_json"]),
            "previous_hash": row["previous_hash"],
        }
        expected = hashlib.sha256(canonical_json(event).encode("utf-8")).hexdigest()
        if row["previous_hash"] != previous or row["event_hash"] != expected:
            return {"valid": False, "checked_events": row["sequence"], "failed_sequence": row["sequence"]}
        previous = row["event_hash"]
    return {"valid": True, "checked_events": len(rows), "head_hash": previous}
