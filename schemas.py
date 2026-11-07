from __future__ import annotations

from typing import Literal

from pydantic import BaseModel, Field, ConfigDict, field_validator, model_validator


class EvidenceItem(BaseModel):
    model_config = ConfigDict(extra="forbid")
    source_id: str = Field(min_length=1, max_length=160)
    excerpt: str = Field(min_length=1, max_length=6000)
    observed_at: str | None = None
    validation_status: str = "unknown"
    classification: Literal["public", "internal"] = "public"
    contains_personal_data: bool = False

    @field_validator("contains_personal_data")
    @classmethod
    def reject_declared_personal_data(cls, value: bool) -> bool:
        if value:
            raise ValueError("Personal data must not be sent to the LLM gateway")
        return value


class GroundedQuestion(BaseModel):
    model_config = ConfigDict(extra="forbid")
    question: str = Field(min_length=5, max_length=4000)
    evidence: list[EvidenceItem] = Field(min_length=1, max_length=30)
    language: str = Field(default="en", max_length=24)

    @model_validator(mode="after")
    def enforce_evidence_classification(self):
        from .config import settings
        if not settings.llm_allow_internal_evidence and any(item.classification != "public" for item in self.evidence):
            raise ValueError("Internal evidence is disabled for LLM processing; use approved public evidence or obtain formal provider/data-processing approval and explicitly configure the gateway")
        return self


class CommunityReportInput(BaseModel):
    model_config = ConfigDict(extra="forbid")
    category: str = Field(min_length=2, max_length=100)
    description: str = Field(min_length=10, max_length=5000)
    location_generalised: str | None = Field(default=None, max_length=300)
    language: str = Field(default="und", max_length=24)
    consent_record: str = Field(min_length=1, max_length=1000)
    evidence_digest: str | None = Field(default=None, max_length=128)


class ScenarioRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    scenario_id: str = Field(min_length=1, max_length=160)
    geography_id: str = Field(min_length=1, max_length=160)
    horizon_days: int = Field(ge=1, le=3650)
    validated_input_ids: list[str] = Field(default_factory=list, max_length=100)
    model_id: str | None = None


class ParetoRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    options: list[dict] = Field(min_length=1, max_length=1000)
    objectives: dict[str, Literal["min", "max"]] = Field(min_length=1, max_length=12)
    hard_constraints: dict = Field(default_factory=dict)


class PrivacyAggregateRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    rows: list[dict] = Field(min_length=1, max_length=100000)
    group_field: str = Field(min_length=1, max_length=80)
    value_field: str = Field(min_length=1, max_length=80)
    unit_id_field: str = Field(min_length=1, max_length=80)
    minimum_group_size: int = Field(default=10, ge=2, le=10000)


class ImpactDiDRequest(BaseModel):
    model_config = ConfigDict(extra="forbid")
    treatment_before: float
    treatment_after: float
    comparison_before: float
    comparison_after: float
    outcome_name: str = Field(min_length=1, max_length=160)
    unit: str = Field(min_length=1, max_length=80)
    assumptions_assessed: dict = Field(default_factory=dict)

    @field_validator("treatment_before", "treatment_after", "comparison_before", "comparison_after")
    @classmethod
    def require_finite_measurement(cls, value: float) -> float:
        import math
        if not math.isfinite(value):
            raise ValueError("Measurements must be finite numeric values")
        return value


class SourceMetadataInput(BaseModel):
    model_config = ConfigDict(extra="forbid")
    source_id: str = Field(min_length=1, max_length=160)
    name: str = Field(min_length=1, max_length=300)
    owner: str = Field(min_length=1, max_length=300)
    licence: str = Field(min_length=1, max_length=300)
    coverage_level: str
    geographies: list[str] = Field(min_length=1, max_length=1000)
    temporal_coverage: str = Field(min_length=1, max_length=160)
    retrieval_method: str = Field(min_length=1, max_length=100)
    validation_status: str = "unassessed"
    source_url: str | None = Field(default=None, max_length=2000)


class CommunityReviewInput(BaseModel):
    model_config = ConfigDict(extra="forbid")
    new_status: Literal["under_review", "verified_restricted", "verified_public", "rejected", "closed_public"]
    reason: str = Field(min_length=10, max_length=2000)
