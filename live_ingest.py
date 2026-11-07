#!/usr/bin/env python3
"""Live World Bank ingestion + baseline-gap report. Needs outbound HTTPS (run it in CI).

Writes ingestion_report.json and BASELINE_REPORT.md to the output directory (and to the GitHub step
summary when available). If retrieval fails, the report says so and NO numbers are produced.
Never prints secrets: this connector needs none.
"""
from __future__ import annotations

import json
import os
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "services" / "ai_gateway"))
os.environ.setdefault("IKOSA_DATABASE_URL", "")

from app import db as db_module  # noqa: E402
from app.connector_sdk import SafeFetcher  # noqa: E402
from app.connector_worldbank import DEFAULT_COUNTRIES, DESCRIPTOR, INDICATORS, WorldBankConnector, fetch_policy  # noqa: E402
from app.ingestion import IngestionRunner, ObservationStore  # noqa: E402

NAMES = {"KEN": "Kenya (Africa)", "IND": "India (Asia)", "BRA": "Brazil (S. America)", "DEU": "Germany (Europe)", "AUS": "Australia (Oceania)", "USA": "USA (N. America)"}


def main(out_dir: str) -> int:
    out = Path(out_dir); out.mkdir(parents=True, exist_ok=True)
    tmp = tempfile.mkdtemp()
    object.__setattr__(db_module.settings, "database_path", os.path.join(tmp, "live.sqlite3"))
    db = db_module.connect()
    runner = IngestionRunner(db, WorldBankConnector(SafeFetcher(fetch_policy())), audit=db_module.append_audit_event)
    reports, failed = [], False
    for code in INDICATORS:
        report = runner.run_worldbank(code, DEFAULT_COUNTRIES, 2000, datetime.now(timezone.utc).year, actor="live-ingest-script")
        reports.append(report)
        failed |= report["status"] != "succeeded"
    store = ObservationStore(db)
    lines = ["# IKOSA first real-data baseline", "", f"Generated {datetime.now(timezone.utc).isoformat()} UTC. Source: {DESCRIPTOR.name} ({DESCRIPTOR.owner}).",
             f"Licence status: **{DESCRIPTOR.licence_review_status}**. Values are national *estimates*; they say nothing about local conditions.", ""]
    table = {}
    if failed:
        lines += ["## Retrieval FAILED", "", "No baseline numbers are reported.", ""] + [f"- `{r.get('run_id')}`: {r['status']} ({r.get('error_code', '')}) after {r.get('attempts')} attempt(s)" for r in reports]
    else:
        for code, spec in INDICATORS.items():
            lines += [f"## {spec.name}", "", "| Country | Latest year | Value (%) | Gap to 100% (pp) |", "|---|---|---|---|"]
            gaps = []
            for iso in DEFAULT_COUNTRIES:
                rows = [r for r in store.latest(code, iso) if r["value"] is not None]
                if not rows:
                    lines.append(f"| {NAMES[iso]} | no value returned | – | – |"); continue
                last = max(rows, key=lambda r: r["period"])
                gap = round(100 - last["value"], 2); gaps.append((iso, gap))
                lines.append(f"| {NAMES[iso]} | {last['period']} | {last['value']:.1f} | {gap:.1f} |")
                table.setdefault(code, {})[iso] = {"year": last["period"], "value": last["value"], "gap_pp": gap}
            if len(gaps) >= 2:
                hi, lo = max(gaps, key=lambda g: g[1]), min(gaps, key=lambda g: g[1])
                lines += ["", f"Widest gap: **{NAMES[hi[0]]}** at {hi[1]:.1f} pp; narrowest: **{NAMES[lo[0]]}** at {lo[1]:.1f} pp (spread {hi[1] - lo[1]:.1f} pp).", ""]
        lines += ["", "Years may differ between countries. Each row shows that country's most recent non-missing value in the pull."]
    lines += ["", "## Ingestion quality", ""] + [f"- {r.get('indicator', '?')}: accepted {r.get('records_accepted')}, rejected {r.get('records_rejected')}, snapshot `{str(r.get('snapshot_sha256'))[:12]}`" for r in reports]
    (out / "ingestion_report.json").write_text(json.dumps({"reports": reports, "table": table}, indent=2, sort_keys=True))
    md = "\n".join(lines) + "\n"
    (out / "BASELINE_REPORT.md").write_text(md)
    if os.getenv("GITHUB_STEP_SUMMARY"):
        with open(os.environ["GITHUB_STEP_SUMMARY"], "a") as fh:
            fh.write(md)
    print(md)
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else "ingestion-output"))
