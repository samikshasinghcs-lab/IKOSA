#!/usr/bin/env python3
"""Report IKOSA deployment prerequisites without exposing secret values."""
from __future__ import annotations
import os
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
checks = []
def check(name: str, ok: bool, detail: str, blocker: bool = True):
    checks.append((name, ok, detail, blocker))

check("Python API source", (ROOT / "services/ai_gateway/app/main.py").is_file(), "FastAPI application source exists")
check("Dependency manifest", (ROOT / "services/ai_gateway/requirements.txt").is_file(), "Python dependency manifest exists")
check("OIDC issuer", bool(os.getenv("IKOSA_OIDC_ISSUER")), "Set by deployment operator; value is not printed")
check("OIDC audience", bool(os.getenv("IKOSA_OIDC_AUDIENCE")), "Set by deployment operator; value is not printed")
check("OIDC JWKS URL", bool(os.getenv("IKOSA_OIDC_JWKS_URL")), "Set by identity provider administrator")
check("LLM endpoint", bool(os.getenv("IKOSA_LLM_BASE_URL")), "OpenAI-compatible endpoint not configured" )
check("LLM model", bool(os.getenv("IKOSA_LLM_MODEL")), "Model identifier not configured")
check("LLM credential", bool(os.getenv("IKOSA_LLM_API_KEY")), "Credential must be supplied securely by operator", blocker=False)
check("Production database URL", bool(os.getenv("IKOSA_DATABASE_URL")), "PostgreSQL adapter is implemented; supply a managed PostgreSQL URL and validate migrations/backups")
check("External data connectors", False, "Registry stores metadata; no production connector is activated or independently validated")
check("Scientific validation", False, "Requires independent domain-expert validation and authorised datasets")
check("Security assessment", False, "Requires independent penetration test, threat review and operational controls")

for name, ok, detail, blocker in checks:
    print(f"{'PASS' if ok else ('BLOCK' if blocker else 'WARN')} | {name} | {detail}")
blocked = sum(1 for _, ok, _, blocker in checks if not ok and blocker)
print(f"\nPreflight: {len(checks)-blocked}/{len(checks)} checks satisfied; {blocked} blocking items.")
print("Production readiness: NOT READY" if blocked else "Preflight complete; this is not an independent production certification.")
raise SystemExit(2 if blocked else 0)
