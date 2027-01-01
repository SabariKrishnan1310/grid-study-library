#!/usr/bin/env python3
"""Check diagram assets and accessibility metadata without claiming scientific accuracy."""
import hashlib
import json
import pathlib
import re
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from urllib.parse import urlsplit, unquote

ROOT = pathlib.Path(".")
OUT = ROOT / "reports/academic-excellence"
OUT.mkdir(parents=True, exist_ok=True)
manifest = json.loads((ROOT / "content/science-diagrams.json").read_text())
assets, failures = [], []
for item in manifest:
    path = ROOT / "public/media" / item["file"]
    errors = []
    if not path.is_file():
        errors.append("Missing asset")
    else:
        data = path.read_bytes()
        if hashlib.sha256(data).hexdigest() != item.get("sha256"):
            errors.append("Asset hash mismatch")
        if path.suffix.lower() == ".svg":
            try:
                if ET.fromstring(data).tag.rsplit("}", 1)[-1] != "svg":
                    errors.append("Invalid SVG root")
            except ET.ParseError:
                errors.append("Invalid SVG XML")
    for field in ("title", "author", "source", "license", "licenseUrl"):
        if not item.get(field):
            errors.append("Missing " + field)
    assets.append({"id": item["id"], "file": item["file"], "errors": errors,
                   "scientificAccuracy": "unverified"})
    failures.extend({"asset": item["id"], "error": e} for e in errors)

class Figures(HTMLParser):
    def __init__(self):
        super().__init__()
        self.images = []
        self.inline_svg = 0
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "img":
            self.images.append((attrs.get("src", ""), attrs.get("alt")))
        if tag == "svg":
            self.inline_svg += 1

resources = []
for path in sorted((ROOT / "content/chapters").glob("*.md")):
    text = path.read_text()
    parser = Figures()
    parser.feed(text)
    images = parser.images + [(url, alt) for alt, url in
        re.findall(r"!\[([^\]]*)\]\(([^\s)]+)\)", text)]
    errors = []
    for url, alt in images:
        if not alt:
            errors.append("Image without alternative text: " + url)
        parsed = urlsplit(url)
        if not parsed.scheme and "/media/" in parsed.path:
            file = ROOT / "public/media" / unquote(parsed.path.split("/media/", 1)[1])
            if not file.is_file():
                errors.append("Missing image: " + url)
    resources.append({"file": str(path), "images": len(images),
                      "inlineSvg": parser.inline_svg, "errors": errors,
                      "scientificAccuracy": "unverified"})
    failures.extend({"resource": str(path), "error": e} for e in errors)

for name, rows in (("diagram-assets", assets), ("diagram-resources", resources)):
    (OUT / (name + ".jsonl")).write_text(
        "".join(json.dumps(r, ensure_ascii=False) + "\n" for r in rows))
print(json.dumps({"sourcedAssets": len(assets), "resources": len(resources),
                  "inlineSvg": sum(r["inlineSvg"] for r in resources),
                  "failures": failures}, indent=2))
raise SystemExit(bool(failures))
