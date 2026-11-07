from __future__ import annotations

from typing import Any

ALLOWED_COVERAGE_LEVELS = {"global", "continental", "national", "administrative", "local", "environmental_region", "site"}
ALLOWED_VALIDATION = {"unassessed", "pending", "validated", "rejected"}


def validate_source_metadata(item: dict[str, Any]) -> dict[str, Any]:
    required = ["source_id", "name", "owner", "licence", "coverage_level", "geographies", "temporal_coverage", "retrieval_method"]
    missing = [key for key in required if not item.get(key)]
    if missing:
        raise ValueError(f"Missing source metadata: {', '.join(missing)}")
    if item["coverage_level"] not in ALLOWED_COVERAGE_LEVELS:
        raise ValueError("Unsupported coverage_level")
    status = item.get("validation_status", "unassessed")
    if status not in ALLOWED_VALIDATION:
        raise ValueError("Unsupported validation_status")
    return {
        **item,
        "validation_status": status,
        "operational_status": "metadata_registered_connector_not_verified",
        "coverage_claim": "declared_by_registrant_not_independently_verified",
    }
