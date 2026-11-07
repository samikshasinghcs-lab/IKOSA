"""Connector SDK: bounded, SSRF-resistant retrieval from explicitly reviewed sources.

This is infrastructure for *individually reviewed connectors*, not a global integration in
itself. Each connector declares a SourceDescriptor (owner, licence, coverage, cadence, units...)
and a hostname allowlist; its status stays STAGED/NOT_CONFIGURED until genuinely connected.

Network safeguards
------------------
* HTTPS only; no embedded credentials; explicit port allowlist (443 by default).
* Strict hostname allowlist, checked on the original URL AND on every redirect hop.
* DNS is resolved ONCE per hop; every returned address must be globally routable; the
  connection is then made to that exact IP ("pinning") while TLS still verifies the
  certificate against the original hostname. This closes DNS-rebinding/TOCTOU gaps.
* Redirects are never followed automatically.
* Response size, wall-clock timeout, content-type allowlist and JSON complexity are bounded.
* Secrets in URLs/headers are redacted before anything is logged or stored.
"""
from __future__ import annotations

import http.client
import ipaddress
import json
import re
import socket
import ssl
import time
import urllib.parse
from dataclasses import dataclass, field
from datetime import datetime, timedelta, timezone
from typing import Any, Callable, Protocol

STATUSES = ("NOT_STARTED", "STAGED", "NOT_CONFIGURED", "IN_DEVELOPMENT", "IMPLEMENTED", "TESTED", "OPERATIONAL", "INDEPENDENTLY_VALIDATED")


class ConnectorError(Exception):
    def __init__(self, code: str, message: str = "", *, retryable: bool = False) -> None:
        super().__init__(message or code)
        self.code, self.retryable = code, retryable


@dataclass(frozen=True)
class SourceDescriptor:
    source_id: str
    name: str
    owner: str
    canonical_url: str
    licence: str
    licence_review_status: str          # e.g. PENDING_STEWARD_CONFIRMATION | CONFIRMED_<date>_<reviewer>
    attribution: str
    access_method: str
    credentials_required: bool
    permitted_purposes: tuple[str, ...]
    geographic_coverage: str
    temporal_coverage: str
    update_cadence_days: int | None
    schema_version: str
    units: tuple[str, ...]
    quality_notes: str
    status: str                          # one of STATUSES; never OPERATIONAL without runtime evidence
    validation_status: str = "unassessed"
    last_successful_retrieval: str | None = None

    def __post_init__(self) -> None:
        if self.status not in STATUSES:
            raise ValueError(f"Unknown status {self.status!r}")

    def as_dict(self) -> dict[str, Any]:
        out = dict(self.__dict__)
        for key in ("permitted_purposes", "units"):
            out[key] = list(out[key])
        return out


@dataclass(frozen=True)
class FetchPolicy:
    allowed_hosts: frozenset[str]
    allowed_ports: frozenset[int] = frozenset({443})
    max_bytes: int = 2_000_000
    timeout_seconds: float = 15.0
    max_redirects: int = 3
    allowed_content_types: tuple[str, ...] = ("application/json",)


@dataclass(frozen=True)
class RawResponse:
    status: int
    headers: dict[str, str]
    body: bytes


@dataclass(frozen=True)
class FetchResult:
    status: int
    content_type: str
    body: bytes
    final_url: str            # redacted
    pinned_ip: str
    hops: int


def is_public_ip(value: str) -> bool:
    try:
        ip = ipaddress.ip_address(value)
    except ValueError:
        return False
    if isinstance(ip, ipaddress.IPv6Address) and ip.ipv4_mapped is not None:
        ip = ip.ipv4_mapped
    return ip.is_global and not ip.is_multicast


def system_resolver(host: str, port: int = 443) -> list[str]:
    return sorted({item[4][0] for item in socket.getaddrinfo(host, port, type=socket.SOCK_STREAM)})


_SECRET_KEY = re.compile(r"(key|token|secret|passw|auth|sig|credential)", re.I)


def redact_url(url: str) -> str:
    parts = urllib.parse.urlsplit(url)
    query = urllib.parse.parse_qsl(parts.query, keep_blank_values=True)
    cleaned = urllib.parse.urlencode([(k, "REDACTED" if _SECRET_KEY.search(k) else v) for k, v in query])
    netloc = parts.hostname or ""
    if parts.port:
        netloc += f":{parts.port}"
    return urllib.parse.urlunsplit((parts.scheme, netloc, parts.path, cleaned, ""))


def validate_url(url: str, policy: FetchPolicy) -> urllib.parse.SplitResult:
    if not isinstance(url, str) or len(url) > 2000:
        raise ConnectorError("url_invalid", "URL missing or too long")
    parts = urllib.parse.urlsplit(url)
    if parts.scheme != "https" or not parts.hostname or parts.username or parts.password:
        raise ConnectorError("url_not_https_or_has_credentials", "URL must be HTTPS without embedded credentials")
    if not policy.allowed_hosts or parts.hostname.lower() not in policy.allowed_hosts:
        raise ConnectorError("host_not_allowlisted", "Host is not explicitly allowlisted by the deployment operator")
    try:
        port = parts.port or 443
    except ValueError:
        raise ConnectorError("url_invalid", "Invalid port") from None
    if port not in policy.allowed_ports:
        raise ConnectorError("port_not_allowed", "Port is not allowed")
    return parts


class Transport(Protocol):
    def get(self, host: str, ip: str, port: int, path_and_query: str, headers: dict[str, str], timeout: float, max_bytes: int) -> RawResponse: ...


class _PinnedHTTPSConnection(http.client.HTTPSConnection):
    def __init__(self, host: str, ip: str, port: int, context: ssl.SSLContext, timeout: float) -> None:
        super().__init__(host, port=port, timeout=timeout, context=context)
        self._pinned_ip = ip

    def connect(self) -> None:
        sock = socket.create_connection((self._pinned_ip, self.port), self.timeout)
        self.sock = self._context.wrap_socket(sock, server_hostname=self.host)  # verifies cert vs hostname


class PinnedHttpsTransport:
    def __init__(self, ssl_context: ssl.SSLContext | None = None) -> None:
        self._context = ssl_context or ssl.create_default_context()
        if self._context.verify_mode != ssl.CERT_REQUIRED or not self._context.check_hostname:
            raise ValueError("TLS verification must stay enabled")

    def get(self, host, ip, port, path_and_query, headers, timeout, max_bytes) -> RawResponse:
        conn = _PinnedHTTPSConnection(host, ip, port, self._context, timeout)
        deadline = time.monotonic() + timeout
        try:
            conn.request("GET", path_and_query, headers={**headers, "Host": host if port == 443 else f"{host}:{port}", "Accept-Encoding": "identity", "Connection": "close"})
            response = conn.getresponse()
            declared = response.getheader("Content-Length")
            if declared and declared.isdigit() and int(declared) > max_bytes:
                raise ConnectorError("response_too_large", "Declared content length exceeds limit")
            chunks, size = [], 0
            while True:
                if time.monotonic() > deadline:
                    raise ConnectorError("timeout", "Wall-clock deadline exceeded", retryable=True)
                chunk = response.read(min(65_536, max_bytes + 1 - size))
                if not chunk:
                    break
                size += len(chunk)
                if size > max_bytes:
                    raise ConnectorError("response_too_large", "Response exceeds byte limit")
                chunks.append(chunk)
            return RawResponse(response.status, {k.lower(): v for k, v in response.getheaders()}, b"".join(chunks))
        except ssl.SSLError as exc:
            raise ConnectorError("tls_verification_failed", "TLS handshake or certificate verification failed") from exc
        except (socket.timeout, TimeoutError) as exc:
            raise ConnectorError("timeout", "Network timeout", retryable=True) from exc
        except (OSError, http.client.HTTPException) as exc:
            raise ConnectorError("network_error", "Network failure", retryable=True) from exc
        finally:
            conn.close()


class SafeFetcher:
    def __init__(self, policy: FetchPolicy, *, resolver: Callable[[str], list[str]] | None = None, transport: Transport | None = None) -> None:
        self._policy = policy
        self._resolver = resolver or system_resolver
        self._transport = transport or PinnedHttpsTransport()

    def fetch(self, url: str, *, headers: dict[str, str] | None = None) -> FetchResult:
        headers = {"User-Agent": "IKOSA-data-connector/0.2", "Accept": ", ".join(self._policy.allowed_content_types), **(headers or {})}
        current = url
        for hop in range(self._policy.max_redirects + 1):
            parts = validate_url(current, self._policy)
            host, port = parts.hostname.lower(), parts.port or 443
            try:
                addresses = self._resolver(host)
            except OSError:
                raise ConnectorError("dns_failure", "DNS resolution failed", retryable=True) from None
            if not addresses or not all(is_public_ip(a) for a in addresses):
                raise ConnectorError("non_public_address", "Host resolved to a non-public address")
            pinned = addresses[0]
            target = parts.path or "/"
            if parts.query:
                target += "?" + parts.query
            raw = self._transport.get(host, pinned, port, target, headers, self._policy.timeout_seconds, self._policy.max_bytes)
            if raw.status in (301, 302, 303, 307, 308):
                location = raw.headers.get("location")
                if not location:
                    raise ConnectorError("redirect_without_location")
                current = urllib.parse.urljoin(current, location)  # re-validated at top of loop
                continue
            if raw.status == 429 or raw.status >= 500:
                raise ConnectorError(f"http_{raw.status}", "Source temporarily unavailable", retryable=True)
            if raw.status != 200:
                raise ConnectorError(f"http_{raw.status}", "Source returned a non-success status")
            content_type = raw.headers.get("content-type", "").split(";")[0].strip().lower()
            if content_type not in self._policy.allowed_content_types:
                raise ConnectorError("content_type_not_allowed", "Unexpected content type")
            return FetchResult(raw.status, content_type, raw.body, redact_url(current), pinned, hop)
        raise ConnectorError("too_many_redirects", "Redirect limit exceeded")


def parse_json_bounded(body: bytes, *, max_depth: int = 12, max_nodes: int = 250_000) -> Any:
    try:
        value = json.loads(body.decode("utf-8"))
    except (UnicodeDecodeError, ValueError, RecursionError):
        raise ConnectorError("payload_not_valid_json", "Payload is not valid UTF-8 JSON") from None
    stack, nodes = [(value, 1)], 0
    while stack:
        item, depth = stack.pop()
        nodes += 1
        if nodes > max_nodes or depth > max_depth:
            raise ConnectorError("payload_too_complex", "JSON exceeds structural limits")
        if isinstance(item, dict):
            stack.extend((v, depth + 1) for v in item.values())
        elif isinstance(item, list):
            stack.extend((v, depth + 1) for v in item)
    return value


def freshness(descriptor: SourceDescriptor, last_success_iso: str | None, now: datetime | None = None) -> dict[str, Any]:
    now = now or datetime.now(timezone.utc)
    if last_success_iso is None:
        return {"state": "never_ingested", "alert": True}
    if descriptor.update_cadence_days is None:
        return {"state": "unknown_cadence", "alert": False, "last_success": last_success_iso}
    age = now - datetime.fromisoformat(last_success_iso)
    limit = timedelta(days=descriptor.update_cadence_days * 2)  # alert after two missed cycles
    return {"state": "stale" if age > limit else "fresh", "alert": age > limit, "age_days": round(age.total_seconds() / 86400, 1), "last_success": last_success_iso}
