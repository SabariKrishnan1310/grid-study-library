#!/usr/bin/env python3
"""Inspect rendered catalogue HTML for visible TeX outside code and math."""
import argparse
import json
import pathlib
import re
from html.parser import HTMLParser

parser = argparse.ArgumentParser()
parser.add_argument("--catalog", default="generated/catalog.json")
parser.add_argument("--output", default="reports/academic-excellence/rendered-math.jsonl")
args = parser.parse_args()

class MathAudit(HTMLParser):
    void = set("area base br col embed hr img input link meta param source track wbr".split())
    def __init__(self):
        super().__init__()
        self.stack = []
        self.expressions = 0
        self.errors = 0
        self.raw = []
    def handle_starttag(self, tag, attrs):
        classes = set(dict(attrs).get("class", "").split())
        self.expressions += int("katex" in classes)
        self.errors += int(bool(classes & {"katex-error", "math-error"}))
        if tag not in self.void:
            self.stack.append((tag, classes))
    def handle_startendtag(self, tag, attrs):
        pass
    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                self.stack = self.stack[:i]
                break
    def handle_data(self, text):
        if any(tag in {"code", "pre", "math", "annotation", "script", "style"}
               or "katex" in classes for tag, classes in self.stack):
            return
        found = re.findall(r"\\(?:[()\[\]]|[A-Za-z]{2,})", text)
        self.raw.extend(found)

rows = []
for chapter in json.loads(pathlib.Path(args.catalog).read_text()):
    audit = MathAudit()
    audit.feed(chapter["html"])
    rows.append({"id": chapter["id"], "expressions": audit.expressions,
                 "renderErrors": audit.errors, "visibleTexCandidates": audit.raw})
output = pathlib.Path(args.output)
output.parent.mkdir(parents=True, exist_ok=True)
output.write_text("".join(json.dumps(r, ensure_ascii=False) + "\n" for r in rows))
bad = [r for r in rows if r["renderErrors"] or r["visibleTexCandidates"]]
print(json.dumps({"resources": len(rows), "expressions": sum(r["expressions"] for r in rows),
                  "resourcesToInspect": len(bad)}, indent=2))
raise SystemExit(bool(bad))
