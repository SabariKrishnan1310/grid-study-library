#!/usr/bin/env python3
"""Compile a reviewed GRID diagram specification to a standalone SVG."""
import argparse
import json
import re
from pathlib import Path
from grid_omnistudio import SceneSpec, compile_svg, parse_ast, THEMES

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("spec", type=Path)
    parser.add_argument("--output-dir", type=Path, default=Path("public/media"))
    parser.add_argument("--write", action="store_true")
    args = parser.parse_args()
    data = json.loads(args.spec.read_text(encoding="utf-8"))
    slug = data.pop("id", "")
    if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", slug):
        raise ValueError("Diagram ID must be a lowercase slug")
    allowed = {"mode", "theme", "export_mode", "title", "expr", "matrix", "triangle", "beam_length", "beam_loads", "show_grid", "show_labels", "congruent_badge"}
    if set(data) - allowed:
        raise ValueError("Unknown diagram options")
    spec = SceneSpec(**data)
    if spec.mode not in ("graph", "linalg", "geometry", "beam") or spec.theme not in THEMES:
        raise ValueError("Invalid diagram mode or theme")
    if spec.export_mode != "frozen":
        raise ValueError("Published diagrams must use the frozen export mode")
    if spec.mode == "graph":
        parse_ast(spec.expr)
    svg, metadata = compile_svg(spec)
    if args.write:
        args.output_dir.mkdir(parents=True, exist_ok=True)
        for suffix, content in ((".svg", svg), (".json", json.dumps(metadata, indent=2, allow_nan=False))):
            with (args.output_dir / (slug + suffix)).open("x", encoding="utf-8") as out:
                out.write(content)
    print(json.dumps({"id": slug, "mode": spec.mode, "written": args.write, "metadata": metadata}, allow_nan=False))

if __name__ == "__main__":
    main()
