from __future__ import annotations

from collections import Counter
from decimal import Decimal, InvalidOperation
from typing import Any


def detect_financial_flags(records: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Conservative deterministic screening. Flags are review leads, never findings of wrongdoing."""
    flags: list[dict[str, Any]] = []
    invoice_keys = Counter(str(row.get("invoice_id", "")).strip() for row in records if row.get("invoice_id"))
    for row in records:
        record_id = str(row.get("record_id", "unknown"))
        invoice_id = str(row.get("invoice_id", "")).strip()
        if invoice_id and invoice_keys[invoice_id] > 1:
            flags.append({"record_id": record_id, "category": "possible_duplicate_invoice", "severity": "review", "evidence": {"invoice_id": invoice_id, "occurrences": invoice_keys[invoice_id]}, "interpretation": "Potential duplicate identifier; verify supplier, contract, credit notes and payment state."})
        try:
            amount = Decimal(str(row.get("amount", "")))
            approved = Decimal(str(row.get("approved_amount", "")))
            if not amount.is_finite() or not approved.is_finite():
                raise InvalidOperation("non-finite financial amount")
            currency = row.get("currency")
            approved_currency = row.get("approved_currency", currency)
            price_year = row.get("price_year")
            approved_price_year = row.get("approved_price_year", price_year)
            if currency and approved_currency and currency == approved_currency and price_year is not None and approved_price_year is not None and str(price_year) == str(approved_price_year):
                if amount > approved:
                    flags.append({"record_id": record_id, "category": "amount_exceeds_recorded_approval", "severity": "review", "evidence": {"amount": str(amount), "approved_amount": str(approved), "currency": currency, "price_year": price_year}, "interpretation": "Recorded amount exceeds supplied approval amount on matching currency and price-year metadata; check amendments, tax and scope."})
            else:
                flags.append({"record_id": record_id, "category": "approval_comparison_basis_missing_or_mismatched", "severity": "verification_gap", "evidence": {"currency": currency, "approved_currency": approved_currency, "price_year": price_year, "approved_price_year": approved_price_year}, "interpretation": "Amounts were not compared because matching currency and price-year metadata are not established."})
        except (InvalidOperation, TypeError, ValueError):
            pass
        if row.get("payment_status") == "paid" and not row.get("delivery_reference"):
            flags.append({"record_id": record_id, "category": "payment_without_delivery_reference", "severity": "verification_gap", "evidence": {"payment_status": "paid", "delivery_reference": None}, "interpretation": "Delivery evidence is absent from this record; this does not establish non-delivery."})
    return flags
