from __future__ import annotations

from collections import defaultdict
from typing import Any


def thresholded_aggregate(rows: list[dict[str, Any]], *, group_field: str, value_field: str, unit_id_field: str, minimum_group_size: int = 10) -> dict[str, Any]:
    """Return threshold-suppressed grouped sums. This is NOT differential privacy."""
    if not 2 <= minimum_group_size <= 10000:
        raise ValueError("minimum_group_size must be between 2 and 10000")
    groups: dict[str, list[float]] = defaultdict(list)
    unit_values: dict[str, dict[str, list[float]]] = defaultdict(lambda: defaultdict(list))
    for row in rows:
        group = str(row.get(group_field, "")).strip()
        unit_id = str(row.get(unit_id_field, "")).strip()
        if not group or not unit_id:
            continue
        try:
            value = float(row[value_field])
        except (KeyError, TypeError, ValueError):
            continue
        if value == value and abs(value) != float("inf"):
            groups[group].append(value)
            unit_values[group][unit_id].append(value)
    result = []
    suppressed = 0
    for group, values in sorted(groups.items()):
        distinct_units = len(unit_values[group])
        if distinct_units < minimum_group_size:
            suppressed += 1
            continue
        # Limit repeated records from one unit from dominating the released aggregate.
        per_unit_means = [sum(unit_rows) / len(unit_rows) for unit_rows in unit_values[group].values()]
        result.append({"group": group, "distinct_units": distinct_units, "record_count": len(values), "sum_of_unit_means": sum(per_unit_means)})
    return {
        "groups": result,
        "suppressed_group_count": suppressed,
        "minimum_group_size": minimum_group_size,
        "unit_count_basis": unit_id_field,
        "privacy_method": "small_group_threshold_suppression",
        "differential_privacy": False,
        "limitations": ["Threshold suppression alone does not prevent all re-identification or differencing attacks.", "Input data must already be lawfully collected and authorised for this analysis."],
    }
