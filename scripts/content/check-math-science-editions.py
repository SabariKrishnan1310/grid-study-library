#!/usr/bin/env python3
"""Check published math/science edition parity and ledger hashes."""
from pathlib import Path
import hashlib
import json

ledger = json.loads(Path("docs/qa/academic-excellence/math-science-ledger.json").read_text())
issues = []
for entry in ledger:
    rid = entry["resourceId"]
    path = Path("content/chapters") / (rid + ".md")
    if not path.exists():
        issues.append("Missing " + rid)
        continue
    data = path.read_bytes()
    if hashlib.sha256(data).hexdigest() != entry["sha256"]:
        issues.append("Hash mismatch " + rid)
    for tier in ("academic", "revision", "recall"):
        suffix = "-grid-" + tier
        if not rid.endswith(suffix):
            continue
        source = Path("content/editions") / rid.removesuffix(suffix) / (tier + ".md")
        if not source.parent.exists():
            # Legacy resources are standalone Markdown, without an edition folder.
            continue
        if not source.exists():
            issues.append("Missing edition source " + rid)
            continue
        body = data.decode().split("---", 2)[2].split("\n## Source references")[0].strip()
        if body != source.read_text().strip():
            issues.append("Edition content mismatch " + rid)
if issues:
    raise SystemExit("\n".join(issues))
print("Checked hashes and published edition parity for", len(ledger), "resources.")
