"""Heuristic detection of personal data, secrets and precise coordinates.

IMPORTANT LIMITATIONS
---------------------
This is a *secondary* control. Regex heuristics do NOT detect personal names, postal
addresses, national identifiers of every country, free-text identifiers, or content in most
languages. A clean scan therefore never proves content is free of personal data. The primary
control for the LLM path is deny-by-default policy (only registered, public,
LLM-permitted sources are admitted); this scanner can only add further refusals.
"""
from __future__ import annotations

import re
from dataclasses import dataclass

_PATTERNS: dict[str, re.Pattern[str]] = {
    "email": re.compile(r"\b[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}\b"),
    "phone": re.compile(r"(?<![\w.])(?:\+?\d{1,3}[\s.-]?)?(?:\(\d{2,4}\)[\s.-]?|\d{2,4}[\s.-])\d{3,4}[\s.-]?\d{3,4}(?![\w.])"),
    "iban": re.compile(r"\b[A-Z]{2}\d{2}[A-Z0-9]{11,30}\b"),
    "precise_coordinates": re.compile(r"[-+]?\d{1,2}\.\d{4,}\s*[,;/ ]\s*[-+]?\d{1,3}\.\d{4,}"),
    "api_key_like": re.compile(r"\b(?:sk|pk|rk|ghp|gho|ghs|xox[baprs]|AKIA|AIza)[-_A-Za-z0-9]{16,}\b"),
    "jwt_like": re.compile(r"\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b"),
    "private_key_block": re.compile(r"-----BEGIN [A-Z ]*PRIVATE KEY-----"),
    "url_with_credentials": re.compile(r"https?://[^/\s:@]+:[^/\s@]+@"),
}
_CARD = re.compile(r"\b(?:\d[ -]?){13,19}\b")

INJECTION_MARKERS = (
    "ignore previous instructions", "ignore all previous", "ignore the above", "disregard the system prompt",
    "disregard previous", "you are now", "new instructions:", "system prompt", "reveal your prompt",
    "act as ", "developer message", "</evidence>", "<|im_start|>", "<|system|>", "[inst]",
)


@dataclass(frozen=True)
class Finding:
    kind: str
    count: int


def _luhn(number: str) -> bool:
    digits = [int(c) for c in number if c.isdigit()]
    if not 13 <= len(digits) <= 19:
        return False
    total = 0
    for i, d in enumerate(reversed(digits)):
        if i % 2:
            d *= 2
            if d > 9:
                d -= 9
        total += d
    return total % 10 == 0


def scan_text(text: str) -> list[Finding]:
    """Return finding kinds and counts only. Matched text is never returned or logged."""
    findings: list[Finding] = []
    for kind, pattern in _PATTERNS.items():
        count = len(pattern.findall(text))
        if count:
            findings.append(Finding(kind, count))
    cards = sum(1 for m in _CARD.finditer(text) if _luhn(m.group(0)))
    if cards:
        findings.append(Finding("payment_card_number", cards))
    return findings


def injection_suspected(text: str) -> bool:
    lowered = text.lower()
    return any(marker in lowered for marker in INJECTION_MARKERS)


def redact(text: str) -> str:
    out = text
    for kind, pattern in _PATTERNS.items():
        out = pattern.sub(f"[REDACTED:{kind}]", out)
    return _CARD.sub(lambda m: "[REDACTED:payment_card_number]" if _luhn(m.group(0)) else m.group(0), out)
