#!/usr/bin/env python3
"""Minimal committed-secret scan (no third-party service). Prints file:line and pattern name only."""
import re, subprocess, sys
PATTERNS = {"private_key": r"-----BEGIN [A-Z ]*PRIVATE KEY-----", "aws_access_key": r"AKIA[0-9A-Z]{16}", "github_token": r"gh[pousr]_[A-Za-z0-9]{30,}",
            "google_api_key": r"AIza[0-9A-Za-z_\-]{30,}", "slack_token": r"xox[baprs]-[A-Za-z0-9-]{10,}", "openai_style_key": r"\bsk-[A-Za-z0-9]{20,}",
            "jwt": r"\beyJ[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{15,}\.[A-Za-z0-9_-]{15,}"}
files = subprocess.run(["git", "ls-files"], capture_output=True, text=True).stdout.split() or subprocess.run(["find", ".", "-type", "f", "-not", "-path", "./node_modules/*", "-not", "-path", "./.git/*"], capture_output=True, text=True).stdout.split()
hits = 0
for f in files:
    if f.endswith((".zip", ".jpg", ".png", ".lock")): continue
    try: text = open(f, encoding="utf-8").read()
    except (UnicodeDecodeError, OSError): continue
    for n, line in enumerate(text.splitlines(), 1):
        if "secret-scan: allow" in line: continue  # deliberate fake fixtures only
        for name, pat in PATTERNS.items():
            if re.search(pat, line): print(f"{f}:{n}: {name}"); hits += 1
print(f"secret scan: {hits} finding(s)"); sys.exit(1 if hits else 0)
