from __future__ import annotations

from typing import Any


def difference_in_differences(payload: dict[str, Any]) -> dict[str, Any]:
    """Calculate a DiD contrast while explicitly avoiding unsupported causal claims."""
    required = ["treatment_before", "treatment_after", "comparison_before", "comparison_after", "outcome_name", "unit"]
    missing = [key for key in required if key not in payload]
    if missing:
        raise ValueError(f"Missing required fields: {', '.join(missing)}")
    values = [payload[key] for key in required[:4]]
    if any(not isinstance(value, (int, float)) for value in values):
        raise ValueError("All four measurements must be numeric")
    treatment_change = float(payload["treatment_after"]) - float(payload["treatment_before"])
    comparison_change = float(payload["comparison_after"]) - float(payload["comparison_before"])
    estimate = treatment_change - comparison_change
    assumptions = payload.get("assumptions_assessed", {})
    parallel_trends = assumptions.get("parallel_trends") is True
    confounders = assumptions.get("major_confounders_reviewed") is True
    return {
        "method": "difference_in_differences",
        "outcome_name": payload["outcome_name"],
        "unit": payload["unit"],
        "treatment_change": treatment_change,
        "comparison_change": comparison_change,
        "difference_in_differences": estimate,
        "causal_interpretation": "not_established",
        "design_readiness": "assumptions_reported_as_assessed" if parallel_trends and confounders else "assumptions_not_fully_attested",
        "assumptions": assumptions,
        "limitations": ["A numeric difference-in-differences contrast is not by itself proof of causation.", "Parallel trends, treatment timing, spillovers, composition changes and confounding require independent design review.", "No uncertainty interval is calculated without an appropriate statistical model and underlying data."],
    }
