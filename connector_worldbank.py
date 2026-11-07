"""World Bank Open Data (WDI) indicator connector.

Scope: country-level, annual indicators only. These are *estimated/modelled* national figures
compiled by the World Bank from underlying agencies; they say nothing about sub-national
conditions and MUST NOT be disaggregated or used to infer local observations.

Status honesty: the parser and fetch path are unit-tested against structural fixtures built from
the documented response shape. NO live retrieval has been executed by the author of this code
(no network access in the build environment). Indicator codes and licence terms must be
confirmed by the source steward before this connector can be promoted beyond IMPLEMENTED.
"""
from __future__ import annotations

import hashlib
import math
import re
import urllib.parse
from dataclasses import dataclass
from typing import Any

from .connector_sdk import ConnectorError, FetchPolicy, SafeFetcher, SourceDescriptor, parse_json_bounded

HOST = "api.worldbank.org"
BASE = f"https://{HOST}/v2"

DESCRIPTOR = SourceDescriptor(
    source_id="WB-WDI-INDICATORS",
    name="World Bank World Development Indicators (selected annual country indicators)",
    owner="The World Bank Group",
    canonical_url="https://api.worldbank.org/v2/",
    licence="Stated by the owner as CC BY 4.0 for World Bank Open Data; the operator MUST confirm current terms before use",
    licence_review_status="PENDING_STEWARD_CONFIRMATION",
    attribution="The World Bank: World Development Indicators (cite indicator code and retrieval date)",
    access_method="Public REST API v2 (JSON), no credentials",
    credentials_required=False,
    permitted_purposes=("research", "public_interest_analysis"),
    geographic_coverage="Country level (ISO 3166-1 alpha-3) for requested countries only; no sub-national resolution; coverage varies by indicator and year",
    temporal_coverage="Annual; availability varies by country and indicator",
    update_cadence_days=365,
    schema_version="wb-api-v2-indicator-json/1",
    units=("percent of population",),
    quality_notes="National estimates/modelled figures compiled from agencies' data; subject to revision; not observations at local scale",
    status="IMPLEMENTED",
)


@dataclass(frozen=True)
class IndicatorSpec:
    code: str
    name: str
    pillar: str
    unit: str
    valid_min: float
    valid_max: float


INDICATORS: dict[str, IndicatorSpec] = {
    "EG.ELC.ACCS.ZS": IndicatorSpec("EG.ELC.ACCS.ZS", "Access to electricity (% of population)", "Energy", "percent of population", 0.0, 100.0),
    "SH.H2O.BASW.ZS": IndicatorSpec("SH.H2O.BASW.ZS", "People using at least basic drinking water services (% of population)", "Water", "percent of population", 0.0, 100.0),
}
# One country per inhabited continent as a representative initial set. Not a coverage claim.
DEFAULT_COUNTRIES = ("KEN", "IND", "BRA", "DEU", "AUS", "USA")

_ISO3 = re.compile(r"^[A-Z]{3}$")
_YEAR = re.compile(r"^(1[89]\d\d|2[01]\d\d)$")


def fetch_policy() -> FetchPolicy:
    return FetchPolicy(allowed_hosts=frozenset({HOST}), max_bytes=2_000_000, timeout_seconds=15.0, max_redirects=2)


def build_url(indicator: str, countries: tuple[str, ...], start_year: int, end_year: int, page: int = 1) -> str:
    if indicator not in INDICATORS:
        raise ConnectorError("indicator_not_registered", "Indicator is not in the reviewed connector registry")
    if not countries or len(countries) > 25 or not all(_ISO3.match(c) for c in countries):
        raise ConnectorError("countries_invalid", "Countries must be 1-25 ISO 3166-1 alpha-3 codes")
    if not (1960 <= start_year <= end_year <= 2100):
        raise ConnectorError("period_invalid", "Invalid year range")
    query = urllib.parse.urlencode({"format": "json", "date": f"{start_year}:{end_year}", "per_page": 1000, "page": page})
    return f"{BASE}/country/{';'.join(countries)}/indicator/{indicator}?{query}"


@dataclass(frozen=True)
class ObservationRecord:
    source_id: str
    series_code: str
    geography_id: str
    geography_level: str
    period: str
    value: float | None
    value_key: str
    unit: str
    value_class: str
    validation_status: str


@dataclass
class ParseResult:
    accepted: list[ObservationRecord]
    rejected: list[dict[str, str]]
    quality: dict[str, Any]


@dataclass
class Snapshot:
    pages: list[Any]
    sha256: str
    urls: list[str]


class WorldBankConnector:
    MAX_PAGES = 5

    def __init__(self, fetcher: SafeFetcher) -> None:
        self._fetcher = fetcher

    def fetch(self, indicator: str, countries: tuple[str, ...], start_year: int, end_year: int) -> Snapshot:
        pages, bodies, urls = [], [], []
        page = 1
        while page <= self.MAX_PAGES:
            result = self._fetcher.fetch(build_url(indicator, countries, start_year, end_year, page))
            parsed = parse_json_bounded(result.body)
            pages.append(parsed)
            bodies.append(result.body)
            urls.append(result.final_url)
            total_pages = _total_pages(parsed)
            if page >= total_pages:
                break
            page += 1
        else:
            raise ConnectorError("pagination_limit_exceeded", "Source has more pages than the connector limit; narrow the request")
        return Snapshot(pages, hashlib.sha256(b"\n".join(bodies)).hexdigest(), urls)


def _total_pages(parsed: Any) -> int:
    if isinstance(parsed, list) and parsed and isinstance(parsed[0], dict):
        pages = parsed[0].get("pages")
        if isinstance(pages, int) and not isinstance(pages, bool) and pages >= 1:
            return pages
    return 1


def parse_snapshot(snapshot: Snapshot, indicator: str, countries: tuple[str, ...], start_year: int, end_year: int) -> ParseResult:
    spec = INDICATORS[indicator]
    requested = set(countries)
    accepted: list[ObservationRecord] = []
    rejected: list[dict[str, str]] = []
    seen: set[tuple[str, str]] = set()
    for page in snapshot.pages:
        if not (isinstance(page, list) and page and isinstance(page[0], dict)):
            raise ConnectorError("unexpected_payload_shape", "Response is not the documented [meta, data] array")
        if "message" in page[0]:  # documented error envelope
            raise ConnectorError("source_reported_error", "Source API returned an error message (check indicator code and parameters)")
        if len(page) < 2 or page[1] is None:
            continue  # valid empty page
        if not isinstance(page[1], list):
            raise ConnectorError("unexpected_payload_shape", "Data section is not a list")
        for row in page[1]:
            reject = lambda reason, row=row: rejected.append({"reason": reason, "geography": str(row.get("countryiso3code", "?"))[:8] if isinstance(row, dict) else "?", "period": str(row.get("date", "?"))[:8] if isinstance(row, dict) else "?"})
            if not isinstance(row, dict):
                rejected.append({"reason": "row_not_object", "geography": "?", "period": "?"})
                continue
            iso3, year = row.get("countryiso3code"), row.get("date")
            if not isinstance(iso3, str) or iso3 not in requested:
                reject("geography_not_requested_or_aggregate")
                continue
            if not isinstance(year, str) or not _YEAR.match(year) or not (start_year <= int(year) <= end_year):
                reject("period_invalid_or_out_of_range")
                continue
            indicator_id = (row.get("indicator") or {}).get("id") if isinstance(row.get("indicator"), dict) else None
            if indicator_id != spec.code:
                reject("indicator_mismatch")
                continue
            key = (iso3, year)
            if key in seen:
                reject("duplicate_geography_period")
                continue
            raw_value = row.get("value")
            if raw_value is None:
                seen.add(key)  # missing is recorded as missing, never as zero or interpolated
                accepted.append(ObservationRecord(DESCRIPTOR.source_id, spec.code, iso3, "country", year, None, "NA", spec.unit, "estimated", "missing_value"))
                continue
            if isinstance(raw_value, bool) or not isinstance(raw_value, (int, float)) or not math.isfinite(raw_value):
                reject("non_numeric_value")
                continue
            if not (spec.valid_min <= raw_value <= spec.valid_max):
                reject("outside_plausible_range")
                continue
            seen.add(key)
            accepted.append(ObservationRecord(DESCRIPTOR.source_id, spec.code, iso3, "country", year, float(raw_value), repr(float(raw_value)), spec.unit, "estimated", "automated_checks_passed_pending_steward_review"))
    present = [r for r in accepted if r.value is not None]
    by_country: dict[str, dict[str, Any]] = {}
    for iso3 in sorted(requested):
        rows = [r for r in present if r.geography_id == iso3]
        by_country[iso3] = {"values": len(rows), "first_period": min((r.period for r in rows), default=None), "last_period": max((r.period for r in rows), default=None),
                            "missing_periods": sum(1 for r in accepted if r.geography_id == iso3 and r.value is None)}
    reasons: dict[str, int] = {}
    for item in rejected:
        reasons[item["reason"]] = reasons.get(item["reason"], 0) + 1
    quality = {
        "indicator": spec.code, "unit": spec.unit, "value_class": "estimated", "requested_countries": sorted(requested),
        "records_accepted": len(accepted), "values_present": len(present), "values_missing": len(accepted) - len(present),
        "records_rejected": len(rejected), "rejection_reasons": reasons, "per_country": by_country,
        "countries_without_any_value": [c for c, v in by_country.items() if v["values"] == 0],
        "checks": ["geography_in_requested_set", "period_format_and_range", "indicator_id_match", "duplicates", "missing_not_imputed", "plausible_range_0_100"],
        "not_checked": ["revision_history_vs_prior_vintage", "independent_cross_validation_against_original_agency_series", "boundary_vintage_changes"],
    }
    return ParseResult(accepted, rejected, quality)
