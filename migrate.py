"""PostgreSQL schema migration command. Run with MIGRATION-OWNER credentials only.

    IKOSA_MIGRATION_DATABASE_URL=postgresql://owner:***@host/db  python -m app.migrate

* Applies versioned, checksummed migrations transactionally under an advisory lock.
* Then (re)applies the explicit least-privilege grants for the runtime role from
  ``app.migrations.RUNTIME_GRANTS``. The runtime role never receives DDL rights and cannot
  UPDATE/DELETE the append-only audit tables.
* ``IKOSA_MIGRATION_DATABASE_URL`` must use a different database user than the runtime
  ``IKOSA_DATABASE_URL``.
"""
from __future__ import annotations

import os
import sys

from .migrations import migrate, runtime_grant_statements


def main() -> None:
    dsn = os.getenv("IKOSA_MIGRATION_DATABASE_URL")
    if not dsn:
        raise SystemExit("IKOSA_MIGRATION_DATABASE_URL is required (migration-owner credentials; not the runtime URL)")
    runtime_role = os.getenv("IKOSA_RUNTIME_DB_ROLE", "ikosa_app")
    try:
        import psycopg
    except ImportError as exc:
        raise SystemExit("psycopg is required: pip install -r requirements.txt") from exc
    with psycopg.connect(dsn, autocommit=True, connect_timeout=10, application_name="ikosa-schema-migrator") as conn:
        applied = migrate(conn, "postgres", log=lambda message: print(message, file=sys.stderr))
        for statement in runtime_grant_statements(runtime_role):
            conn.execute(statement)
    print(f"IKOSA migrations applied: {applied or 'none pending'}; runtime grants for role {runtime_role!r} refreshed.")


if __name__ == "__main__":
    main()
