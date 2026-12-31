#!/usr/bin/env python3
"""Render a reviewed, labelled data chart for print and screen."""
import argparse
import json
import math
from html import escape
from pathlib import Path

COLORS = ["#2865a0", "#167a78", "#a85c16"]


def render(spec):
    xmax, ymax = spec["xMax"], spec["yMax"]
    if not all(isinstance(v, (int, float)) and math.isfinite(v) and v > 0 for v in (xmax, ymax)):
        raise ValueError("Axis maxima must be positive finite numbers")
    series = spec["series"]
    if not 1 <= len(series) <= len(COLORS):
        raise ValueError("One to three series required")
    parts = []
    def label(x, y, value, size=14, anchor="start", color="#162238"):
        parts.append(f'<text x="{x}" y="{y}" font-size="{size}" text-anchor="{anchor}" fill="{color}">{escape(str(value))}</text>')
    def line(x1, y1, x2, y2, color, width=1):
        parts.append(f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{color}" stroke-width="{width}"/>')
    def point(x, y):
        if not all(isinstance(v, (int, float)) and math.isfinite(v) for v in (x, y)) or not (0 <= x <= xmax and 0 <= y <= ymax):
            raise ValueError("Point outside finite chart bounds")
        return (78 + 470 * x / xmax, 280 - 205 * y / ymax)
    label(25, 30, spec["title"], 19)
    for i in range(6):
        x, y = 78 + 470 * i / 5, 280 - 205 * i / 5
        line(x, 75, x, 280, "#c8d7e9")
        line(78, y, 548, y, "#c8d7e9")
        label(x, 299, f"{xmax*i/5:g}", 12, "middle")
        label(67, y+4, f"{ymax*i/5:g}", 12, "end")
    line(78, 75, 78, 280, "#162238", 2)
    line(78, 280, 548, 280, "#162238", 2)
    label(78, 61, spec["yLabel"], 14)
    label(548, 319, spec["xLabel"], 14, "end")
    for i, s in enumerate(series):
        points = [point(*p) for p in s["points"]]
        if len(points) < 2:
            raise ValueError("Each series needs two points")
        coords = " ".join(f"{x:.2f},{y:.2f}" for x, y in points)
        color = COLORS[i]
        parts.append(f'<polyline points="{coords}" fill="none" stroke="{color}" stroke-width="3"/>')
        for x, y in points:
            parts.append(f'<circle cx="{x}" cy="{y}" r="4" fill="{color}" stroke="white" stroke-width="1"/>')
        label(385 + i*85, 60, s["label"], 13, "middle", color)
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 334" role="img" font-family="system-ui,sans-serif">'
            f'<title>{escape(spec["title"])}</title><desc>{escape(spec["description"])}</desc>'
            '<rect width="620" height="334" rx="10" fill="#f4f8ff"/>' + "".join(parts) + '</svg>\n')


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("spec", type=Path)
    parser.add_argument("--write", action="store_true")
    args = parser.parse_args()
    spec = json.loads(args.spec.read_text())
    svg = render(spec)
    if args.write:
        if not all(c.islower() or c.isdigit() or c == "-" for c in spec["id"]):
            raise ValueError("Invalid chart id")
        output = Path(__file__).resolve().parents[2] / "public/media" / (spec["id"] + ".svg")
        with output.open("x") as file:
            file.write(svg)
    else:
        print(svg, end="")
