from __future__ import annotations

from typing import Any
import math


def pareto_frontier(options: list[dict[str, Any]], objectives: dict[str, str], hard_constraints: dict[str, Any] | None = None) -> dict[str, Any]:
    """Compute a transparent non-dominated set. Constraints are never optimised away."""
    if not objectives:
        raise ValueError("At least one objective is required")
    if any(direction not in {"min", "max"} for direction in objectives.values()):
        raise ValueError("Objective direction must be 'min' or 'max'")
    protected_terms = ("rights", "privacy", "legal", "safety", "safeguard", "consent", "animal_harm_threshold", "ecological_floor")
    if any(any(term in key.lower() for term in protected_terms) for key in objectives):
        raise ValueError("Rights, privacy, legal, safety and non-negotiable safeguard requirements cannot be optimisation objectives; encode them as hard constraints and review gates")
    if len(options) > 1000:
        raise ValueError("At most 1000 options may be compared")
    constraints = hard_constraints or {}

    def feasible(option: dict[str, Any]) -> bool:
        for key, rule in constraints.items():
            value = option.get(key)
            if not isinstance(rule, dict) or value is None:
                return False
            if "max" in rule and value > rule["max"]:
                return False
            if "min" in rule and value < rule["min"]:
                return False
            if "allowed" in rule and value not in rule["allowed"]:
                return False
        return all(isinstance(option.get(key), (int, float)) and not isinstance(option.get(key), bool) for key in objectives)

    for option in options:
        for key in objectives:
            value = option.get(key)
            if isinstance(value, (int, float)) and not isinstance(value, bool) and not math.isfinite(float(value)):
                raise ValueError(f"Objective '{key}' must be finite")
    candidates = [item for item in options if feasible(item)]

    def dominates(a: dict[str, Any], b: dict[str, Any]) -> bool:
        no_worse = True
        strictly_better = False
        for key, direction in objectives.items():
            av, bv = float(a[key]), float(b[key])
            if direction == "min":
                no_worse &= av <= bv
                strictly_better |= av < bv
            else:
                no_worse &= av >= bv
                strictly_better |= av > bv
        return no_worse and strictly_better

    frontier = [candidate for candidate in candidates if not any(dominates(other, candidate) for other in candidates if other is not candidate)]
    return {
        "status": "pareto_frontier_computed",
        "options_considered": len(options),
        "feasible_options": len(candidates),
        "excluded_infeasible": len(options) - len(candidates),
        "frontier": frontier,
        "objectives": objectives,
        "hard_constraints": constraints,
        "interpretation": "Non-dominated alternatives only; this is not an approval or an automatically selected winner.",
        "limitations": ["Input estimates and constraints are caller-supplied and are not independently validated.", "No legal, rights, privacy, safety or ecological safeguard should be represented as a tradable objective."],
    }
