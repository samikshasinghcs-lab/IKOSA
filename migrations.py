"""Versioned schema migrations.

* Migration files live in ``services/ai_gateway/migrations/<dialect>/NNNN_name.sql``.
* ``postgres`` is the production dialect. ``sqlite`` is an explicitly labelled DEV/TEST adapter.
* Each migration runs in one transaction together with its ``schema_migrations`` row.
* A SHA-256 checksum is stored; editing an applied migration is detected (drift) and refused.
* PostgreSQL runs take an advisory lock so two migrators cannot interleave.
* The APPLICATION RUNTIME NEVER CALLS THIS for PostgreSQL: run it with migration-owner
  credentials (``python -m app.migrate``). Runtime credentials receive only the explicit
  grants in RUNTIME_GRANTS (no DDL, no UPDATE/DELETE on append-only tables).
"""
from __future__ import annotations

import hashlib
import re
import sqlite3
from dataclasses import dataclass
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

MIGRATIONS_ROOT = Path(__file__).resolve().parent.parent / "migrations"
_ADVISORY_LOCK_KEY = 7203115
_FILE = re.compile(r"^(\d{4})_([a-z0-9_]+)\.sql$")

# Explicit least-privilege manifest. Every table created by a migration MUST appear here
# (enforced by a unit test), so a new table is never silently granted or silently unreachable.
RUNTIME_GRANTS: dict[str, tuple[str, ...]] = {
    "SELECT, INSERT, UPDATE, DELETE": ("community_reports", "source_registry"),
    "SELECT, INSERT": ("audit_events", "community_report_reviews", "observations", "ingestion_dead_letters"),
    "SELECT, INSERT, UPDATE": ("ingestion_runs", "ingestion_checkpoints", "workflow_runs", "workflow_steps"),
    "SELECT": ("schema_migrations",),
}


class MigrationError(Exception):
    pass


class MigrationDriftError(MigrationError):
    pass


@dataclass(frozen=True)
class Migration:
    version: int
    name: str
    sql: str
    checksum: str


def discover(dialect: str, root: Path | None = None) -> list[Migration]:
    if dialect not in {"postgres", "sqlite"}:
        raise MigrationError(f"Unknown dialect {dialect!r}")
    folder = (root or MIGRATIONS_ROOT) / dialect
    found: list[Migration] = []
    for path in sorted(folder.glob("*.sql")):
        match = _FILE.match(path.name)
        if not match:
            raise MigrationError(f"Bad migration file name: {path.name}")
        text = path.read_bytes().decode("utf-8").replace("\r\n", "\n")
        found.append(Migration(int(match.group(1)), match.group(2), text, hashlib.sha256(text.encode("utf-8")).hexdigest()))
    versions = [m.version for m in found]
    if versions != list(range(1, len(versions) + 1)):
        raise MigrationError(f"Migration versions must be contiguous from 1; found {versions}")
    return found


def table_names(sql: str) -> set[str]:
    return set(re.findall(r"CREATE TABLE IF NOT EXISTS\s+([a-z_]+)", sql, flags=re.I))


def _split_sqlite(sql: str) -> list[str]:
    statements, buffer = [], ""
    for line in sql.splitlines(keepends=True):
        buffer += line
        if sqlite3.complete_statement(buffer):
            statements.append(buffer.strip())
            buffer = ""
    if buffer.strip() and not all(l.strip().startswith("--") or not l.strip() for l in buffer.splitlines()):
        raise MigrationError("Trailing incomplete SQL statement in migration")
    return statements


def _q(sql: str, dialect: str) -> str:
    return sql.replace("?", "%s") if dialect == "postgres" else sql


def _fetchone(conn: Any, sql: str, params: tuple, dialect: str):
    cursor = conn.execute(_q(sql, dialect), params)
    return cursor.fetchone()


def _ensure_tracking_table(conn: Any, dialect: str) -> None:
    conn.execute("CREATE TABLE IF NOT EXISTS schema_migrations (version INTEGER PRIMARY KEY, applied_at TEXT NOT NULL)")
    if dialect == "postgres":
        conn.execute("ALTER TABLE schema_migrations ADD COLUMN IF NOT EXISTS name TEXT")
        conn.execute("ALTER TABLE schema_migrations ADD COLUMN IF NOT EXISTS checksum TEXT")
    else:
        cols = {row[1] for row in conn.execute("PRAGMA table_info(schema_migrations)").fetchall()}
        for column in ("name", "checksum"):
            if column not in cols:
                conn.execute(f"ALTER TABLE schema_migrations ADD COLUMN {column} TEXT")


def _run_sql(conn: Any, migration: Migration, dialect: str, tolerate_existing: bool) -> None:
    if dialect == "postgres":
        conn.execute(migration.sql)  # simple-query protocol: multi-statement allowed, no params
        return
    for statement in _split_sqlite(migration.sql):
        try:
            conn.execute(statement)
        except sqlite3.OperationalError as exc:
            if tolerate_existing and ("duplicate column name" in str(exc) or "already exists" in str(exc)):
                continue  # legacy adoption: object already present from the pre-versioning schema
            raise


def migrate(conn: Any, dialect: str, *, root: Path | None = None, log=lambda message: None) -> list[int]:
    """Apply pending migrations. ``conn`` must be in autocommit mode (explicit BEGIN/COMMIT used)."""
    migrations = discover(dialect, root)
    applied_now: list[int] = []
    if dialect == "postgres":
        conn.execute(f"SELECT pg_advisory_lock({_ADVISORY_LOCK_KEY})")
    try:
        _ensure_tracking_table(conn, dialect)
        known = {m.version for m in migrations}
        recorded = {row[0] if not isinstance(row, dict) else row["version"] for row in conn.execute("SELECT version FROM schema_migrations").fetchall()}
        if recorded - known:
            raise MigrationError(f"Database has migrations unknown to this code: {sorted(recorded - known)} (database is newer than application)")
        for migration in migrations:
            row = _fetchone(conn, "SELECT checksum FROM schema_migrations WHERE version = ?", (migration.version,), dialect)
            stored = None if row is None else (row["checksum"] if isinstance(row, dict) else row[0])
            if row is not None and stored == migration.checksum:
                continue
            if row is not None and stored is not None:
                raise MigrationDriftError(f"Migration {migration.version:04d}_{migration.name} was modified after being applied")
            adopting = row is not None  # legacy row without checksum: re-run idempotently, then record
            conn.execute("BEGIN")
            try:
                _run_sql(conn, migration, dialect, tolerate_existing=adopting)
                now = datetime.now(timezone.utc).isoformat()
                if adopting:
                    conn.execute(_q("UPDATE schema_migrations SET name = ?, checksum = ? WHERE version = ?", dialect), (migration.name, migration.checksum, migration.version))
                else:
                    conn.execute(_q("INSERT INTO schema_migrations(version, applied_at, name, checksum) VALUES(?,?,?,?)", dialect), (migration.version, now, migration.name, migration.checksum))
                conn.execute("COMMIT")
            except Exception:
                conn.execute("ROLLBACK")
                raise
            applied_now.append(migration.version)
            log(f"applied {migration.version:04d}_{migration.name}{' (adopted legacy row)' if adopting else ''}")
    finally:
        if dialect == "postgres":
            conn.execute(f"SELECT pg_advisory_unlock({_ADVISORY_LOCK_KEY})")
    return applied_now


def runtime_grant_statements(role: str) -> list[str]:
    """SQL (already identifier-quoted) giving a runtime role exactly the manifest's privileges."""
    if not re.fullmatch(r"[a-z_][a-z0-9_]{0,62}", role):
        raise MigrationError("Runtime role must be a simple lower-case SQL identifier")
    quoted = f'"{role}"'
    statements = [
        f"REVOKE ALL ON ALL TABLES IN SCHEMA public FROM {quoted}",
        f"GRANT USAGE ON SCHEMA public TO {quoted}",
    ]
    for privileges, tables in RUNTIME_GRANTS.items():
        statements.append(f"GRANT {privileges} ON {', '.join(tables)} TO {quoted}")
    statements.append(f"GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO {quoted}")
    return statements
