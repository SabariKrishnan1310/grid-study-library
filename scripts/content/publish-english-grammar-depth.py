#!/usr/bin/env python3
"""Attach the original English grammar practice to each existing guide tier."""
from pathlib import Path
root=Path(__file__).resolve().parents[2]
for tier in ("academic","revision","recall"):
    addition=(root/f"scripts/content/english-grammar-depth-{tier}.md").read_text().strip()
    marker="<!-- English grammar depth -->"
    for family in ("guided","study-grid"):
        path=root/f"content/chapters/grade-9-english-grammar-{family}-{tier}.md"
        text=path.read_text()
        if marker in text:
            text=text.split(marker,1)[0].rstrip()
        text=text.rstrip()+"\n\n"+marker+"\n\n"+addition+"\n"
        path.write_text(text)
