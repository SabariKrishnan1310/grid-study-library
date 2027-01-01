#!/usr/bin/env python3
"""Check actual built exports. Text extraction is not visual or factual review."""
import argparse
import concurrent.futures
import hashlib
import json
import pathlib
import re
import subprocess

parser = argparse.ArgumentParser()
parser.add_argument("--downloads", default="public/downloads")
parser.add_argument("--archive", default="public/archive")
parser.add_argument("--catalog", default="generated/catalog.json")
parser.add_argument("--raster-check", action="store_true", help="Render every PDF page at low resolution to detect blank pages")
parser.add_argument("--output", default="reports/academic-excellence/export-checks.jsonl")
args = parser.parse_args()
downloads, archive = pathlib.Path(args.downloads), pathlib.Path(args.archive)
catalog = json.loads(pathlib.Path(args.catalog).read_text())

def digest(data):
    return hashlib.sha256(data).hexdigest()

def check(chapter):
    ident = chapter["id"]
    errors, observations = [], []
    row = {"id": ident, "errors": errors, "observations": observations, "files": {}}
    for ext in ("md", "html", "pdf"):
        file = downloads / (ident + "." + ext)
        if not file.is_file():
            errors.append("Missing " + ext)
            continue
        data = file.read_bytes()
        row["files"][ext] = {"bytes": len(data), "sha256": digest(data)}
        if not data:
            errors.append("Empty " + ext)
        if ext == "md":
            text = data.decode("utf-8")
            front = text.split("---", 2)[1] if text.startswith("---") else ""
            try:
                actual = json.loads(front).get("id") if front.strip().startswith("{") else None
            except json.JSONDecodeError:
                actual = None
            if actual != ident and not re.search(r"^id:\s*[\"']?" + re.escape(ident) + r"[\"']?\s*$", text, re.M):
                errors.append("Markdown resource ID mismatch")
        if ext == "html":
            text = data.decode("utf-8")
            if "<html" not in text.lower() or "</html>" not in text.lower():
                errors.append("Incomplete HTML")
            if 'class="math-error"' in text or 'class="katex-error"' in text:
                errors.append("HTML math rendering error")
            if re.search(r'<img\b[^>]*\bsrc="[^"]*/media/[^"]+"', text, re.I):
                errors.append("HTML export contains unembedded local media")
        if ext == "pdf":
            if not data.startswith(b"%PDF-"):
                errors.append("Invalid PDF signature")
                continue
            info = subprocess.run(["pdfinfo", str(file)], capture_output=True, text=True)
            pages = re.search(r"^Pages:\s+(\d+)", info.stdout, re.M)
            if info.returncode or not pages or int(pages.group(1)) < 1:
                errors.append("PDF parsing failed")
            else:
                row["pages"] = int(pages.group(1))
            extract = subprocess.run(["pdftotext", "-layout", str(file), "-"], capture_output=True)
            if extract.returncode:
                errors.append("PDF text extraction failed")
            else:
                pages_text = extract.stdout.decode("utf-8", errors="replace").split("\f")
                row["textlessPageCandidates"] = sum(not p.strip() for p in pages_text[:-1])
                if row["textlessPageCandidates"]:
                    observations.append("Textless pages require visual inspection; may contain images")
            if args.raster_check:
                raster = subprocess.run(["pdftoppm", "-scale-to", "128", "-gray", str(file)], capture_output=True)
                if raster.returncode:
                    errors.append("PDF rasterisation failed")
                else:
                    raster_data = raster.stdout
                    pos, page_number, blank = 0, 0, []
                    while pos < len(raster_data):
                        header = re.match(rb"P5\s+(\d+)\s+(\d+)\s+255[ \t\r\n]", raster_data[pos:])
                        if not header:
                            errors.append("Invalid raster output")
                            break
                        width, height = map(int, header.groups())
                        start = pos + header.end()
                        pixels = raster_data[start:start + width * height]
                        if len(pixels) != width * height:
                            errors.append("Truncated raster output")
                            break
                        page_number += 1
                        if sum(v < 245 for v in pixels) < max(3, len(pixels) // 1000):
                            blank.append(page_number)
                        pos = start + width * height
                    row["rasterPages"] = page_number
                    row["nearBlankPages"] = blank
                    if page_number != row.get("pages"):
                        errors.append("Raster page count mismatch")
                    if blank:
                        observations.append("Near-blank pages require visual review")
            original = chapter.get("archive", "")
            if original.endswith(".html"):
                original = original[:-5] + ".pdf"
            original_file = archive / original
            if chapter.get("pdfOnly") and original and original_file.is_file() and original_file.stat().st_size:
                row["originalPdfIdentical"] = data == original_file.read_bytes()
                if not row["originalPdfIdentical"]:
                    errors.append("Original PDF changed")
    return row

with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
    rows = list(pool.map(check, catalog))
output = pathlib.Path(args.output)
output.parent.mkdir(parents=True, exist_ok=True)
output.write_text("".join(json.dumps(row, separators=(",", ":")) + "\n" for row in rows))
failures = [r for r in rows if r["errors"]]
print(json.dumps({"resources":len(rows),"failures":len(failures),
    "originalPdfs":sum(r.get("originalPdfIdentical",False) for r in rows),
    "textlessPageCandidates":sum(r.get("textlessPageCandidates",0) for r in rows),
    "evidence":str(output)}, indent=2))
raise SystemExit(bool(failures))
