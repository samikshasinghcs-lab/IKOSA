from __future__ import annotations
import ipaddress, os, socket
from urllib.parse import urlparse
import httpx
from fastapi import HTTPException

MAX_BYTES = 2_000_000
TIMEOUT = 15.0

def _allowed_hosts() -> set[str]:
    return {h.strip().lower() for h in os.getenv("IKOSA_DATA_SOURCE_ALLOWED_HOSTS", "").split(",") if h.strip()}

def validate_public_https_url(url: str) -> str:
    parsed = urlparse(url)
    if parsed.scheme != "https" or not parsed.hostname or parsed.username or parsed.password:
        raise HTTPException(422, "Connector URL must be an HTTPS URL without embedded credentials")
    host = parsed.hostname.lower()
    allowed = _allowed_hosts()
    if not allowed or host not in allowed:
        raise HTTPException(403, "Connector host is not explicitly allowlisted by the deployment operator")
    try:
        addresses = socket.getaddrinfo(host, 443, type=socket.SOCK_STREAM)
        if not addresses:
            raise ValueError("no DNS records")
        for item in addresses:
            ip = ipaddress.ip_address(item[4][0])
            if not ip.is_global:
                raise ValueError("non-public address")
    except Exception as exc:
        raise HTTPException(403, "Connector host failed public-address validation") from exc
    return url

async def fetch_authorised_source(url: str) -> dict:
    validate_public_https_url(url)
    try:
        async with httpx.AsyncClient(timeout=TIMEOUT, follow_redirects=False, headers={"User-Agent":"IKOSA-data-connector/0.1"}) as client:
            async with client.stream("GET", url) as response:
                response.raise_for_status()
                content_type = response.headers.get("content-type", "")
                chunks, size = [], 0
                async for chunk in response.aiter_bytes():
                    size += len(chunk)
                    if size > MAX_BYTES:
                        raise HTTPException(413, "Source response exceeds the 2 MB connector limit")
                    chunks.append(chunk)
                return {"status_code": response.status_code, "content_type": content_type,
                        "bytes": size, "body": b"".join(chunks).decode("utf-8", errors="replace"),
                        "retrieved_from": url, "validation_status": "retrieved_unvalidated"}
    except HTTPException:
        raise
    except httpx.HTTPError as exc:
        raise HTTPException(502, "Authorised data source retrieval failed") from exc
