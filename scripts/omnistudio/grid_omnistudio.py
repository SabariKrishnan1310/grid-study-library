#!/usr/bin/env python3
"""GRID OmniStudio — Zero-dependency Python AST math, geometry, physics & native SVG compiler."""

from __future__ import annotations

import argparse
import html
import json
import math
import re
import unittest
from dataclasses import dataclass, field
from pathlib import Path
from typing import Any, Callable, Dict, List, Optional, Tuple


# =============================================================================
# 1. Safe Recursive-Descent AST Math Parser & Evaluator (No eval / exec)
# =============================================================================

_TOKEN_RE = re.compile(
    r"\s*(?:(\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)"
    r"|([A-Za-z_][A-Za-z0-9_]*)"
    r"|(\*\*|==|!=|<=|>=|[+\-*/^(),]))"
)

SAFE_FUNCS: Dict[str, Callable[[float], float]] = {
    "sin": math.sin,
    "cos": math.cos,
    "tan": math.tan,
    "asin": math.asin,
    "acos": math.acos,
    "atan": math.atan,
    "sqrt": math.sqrt,
    "abs": abs,
    "log": math.log,
    "exp": math.exp,
    "floor": math.floor,
    "ceil": math.ceil,
}

SAFE_CONSTS: Dict[str, float] = {
    "pi": math.pi,
    "e": math.e,
    "tau": math.tau,
}


class MathParseError(ValueError):
    pass


def tokenize_expr(expr: str) -> List[Tuple[str, str]]:
    expr = expr.strip()
    if not expr or len(expr) > 512:
        raise MathParseError("Expression must contain 1–512 characters")
    tokens: List[Tuple[str, str]] = []
    pos = 0
    while pos < len(expr):
        m = _TOKEN_RE.match(expr, pos)
        if not m:
            raise MathParseError(f"Unexpected token at position {pos}: {expr[pos:]!r}")
        num, ident, op = m.groups()
        if num is not None:
            tokens.append(("NUM", num))
        elif ident is not None:
            tokens.append(("IDENT", ident))
        elif op is not None:
            tokens.append(("OP", op))
        pos = m.end()
    tokens.append(("EOF", ""))
    return tokens


class ASTParser:
    def __init__(self, tokens: List[Tuple[str, str]]) -> None:
        self.tokens = tokens
        self.idx = 0

    def peek(self) -> Tuple[str, str]:
        return self.tokens[self.idx]

    def consume(self) -> Tuple[str, str]:
        tok = self.tokens[self.idx]
        self.idx += 1
        return tok

    def parse(self) -> Dict[str, Any]:
        node = self.parse_add_sub()
        if self.peek()[0] != "EOF":
            raise MathParseError(f"Unexpected trailing token: {self.peek()}")
        return node

    def parse_add_sub(self) -> Dict[str, Any]:
        node = self.parse_mul_div()
        while self.peek() == ("OP", "+") or self.peek() == ("OP", "-"):
            op = self.consume()[1]
            rhs = self.parse_mul_div()
            node = {"type": "bin", "op": op, "left": node, "right": rhs}
        return node

    def parse_mul_div(self) -> Dict[str, Any]:
        node = self.parse_unary()
        while True:
            tok = self.peek()
            if tok in (("OP", "*"), ("OP", "/")):
                op = self.consume()[1]
                rhs = self.parse_unary()
                node = {"type": "bin", "op": op, "left": node, "right": rhs}
            elif tok[0] in ("NUM", "IDENT") or tok == ("OP", "("):
                # Implicit multiplication: 2x, 2(x+1), (x+1)(x-1)
                rhs = self.parse_unary()
                node = {"type": "bin", "op": "*", "left": node, "right": rhs}
            else:
                break
        return node

    def parse_unary(self) -> Dict[str, Any]:
        if self.peek() == ("OP", "-"):
            self.consume()
            return {"type": "unary", "op": "-", "arg": self.parse_unary()}
        if self.peek() == ("OP", "+"):
            self.consume()
            return self.parse_unary()
        return self.parse_power()

    def parse_power(self) -> Dict[str, Any]:
        base = self.parse_primary()
        if self.peek() in (("OP", "^"), ("OP", "**")):
            self.consume()
            exp_node = self.parse_unary()
            return {"type": "bin", "op": "^", "left": base, "right": exp_node}
        return base

    def parse_primary(self) -> Dict[str, Any]:
        kind, val = self.peek()
        if kind == "NUM":
            self.consume()
            return {"type": "num", "value": float(val)}
        if kind == "IDENT":
            self.consume()
            if self.peek() == ("OP", "(") and val.lower() in SAFE_FUNCS:
                self.consume()
                args: List[Dict[str, Any]] = []
                if self.peek() != ("OP", ")"):
                    args.append(self.parse_add_sub())
                    while self.peek() == ("OP", ","):
                        self.consume()
                        args.append(self.parse_add_sub())
                if self.peek() != ("OP", ")"):
                    raise MathParseError(f"Expected ')' after call to {val}")
                self.consume()
                return {"type": "call", "name": val.lower(), "args": args}
            return {"type": "var", "name": val}
        if (kind, val) == ("OP", "("):
            self.consume()
            inner = self.parse_add_sub()
            if self.peek() != ("OP", ")"):
                raise MathParseError("Expected ')'")
            self.consume()
            return inner
        raise MathParseError(f"Unexpected token in primary: {(kind, val)}")


def parse_ast(expr: str) -> Dict[str, Any]:
    return ASTParser(tokenize_expr(expr)).parse()


def eval_ast(node: Dict[str, Any], env: Optional[Dict[str, float]] = None) -> float:
    env = env or {}
    t = node["type"]
    if t == "num":
        return float(node["value"])
    if t == "var":
        name = node["name"]
        if name in env:
            return float(env[name])
        if name.lower() in SAFE_CONSTS:
            return float(SAFE_CONSTS[name.lower()])
        raise MathParseError(f"Unknown variable: {name}")
    if t == "unary":
        v = eval_ast(node["arg"], env)
        return -v if node["op"] == "-" else v
    if t == "bin":
        a = eval_ast(node["left"], env)
        b = eval_ast(node["right"], env)
        op = node["op"]
        if op == "+":
            return a + b
        if op == "-":
            return a - b
        if op == "*":
            return a * b
        if op == "/":
            if b == 0:
                raise MathParseError("Division by zero")
            return a / b
        if op == "^":
            if a < 0 and not b.is_integer():
                raise MathParseError("Power is outside the real domain")
            if abs(b) > 1024:
                raise MathParseError("Exponent exceeds the supported range")
            return math.pow(a, b)
    if t == "call":
        fn = SAFE_FUNCS.get(node["name"])
        if not fn or len(node["args"]) != 1:
            raise MathParseError(f"Unsupported function: {node['name']}")
        return float(fn(eval_ast(node["args"][0], env)))
    raise MathParseError(f"Unknown AST node type: {t}")


def derivative_central(ast: Dict[str, Any], x: float, h: float = 1e-5) -> float:
    y1 = eval_ast(ast, {"x": x + h})
    y0 = eval_ast(ast, {"x": x - h})
    if not (math.isfinite(y1) and math.isfinite(y0)):
        return math.nan
    return (y1 - y0) / (2.0 * h)


# =============================================================================
# 2. Linear Algebra, Euclidean Geometry & Beam Statics Solvers
# =============================================================================

def analyze_matrix_2x2(m: List[List[float]]) -> Dict[str, Any]:
    a, b = m[0][0], m[0][1]
    c, d = m[1][0], m[1][1]
    det = a * d - b * c
    trace = a + d
    disc = trace * trace - 4.0 * det
    singular = abs(det) < 1e-12
    eigvals: List[Dict[str, Any]] = []
    if disc >= 0:
        s = math.sqrt(disc)
        values = [(trace + s) / 2.0, (trace - s) / 2.0]
        if abs(s) < 1e-12 and abs(b) < 1e-12 and abs(c) < 1e-12 and abs(a-d) < 1e-12:
            eigvals = [{"lambda": values[0], "vector": [1.0, 0.0]},
                       {"lambda": values[0], "vector": [0.0, 1.0]}]
            values = []
        elif abs(s) < 1e-12:
            values = values[:1]
        for lam in values:
            # (A - lam I) v = 0
            if abs(b) > 1e-9:
                vec = [b, lam - a]
            elif abs(c) > 1e-9:
                vec = [lam - d, c]
            else:
                vec = [1.0, 0.0] if abs(a - lam) <= abs(d - lam) else [0.0, 1.0]
            norm = math.hypot(vec[0], vec[1]) or 1.0
            eigvals.append({"lambda": lam, "vector": [vec[0] / norm, vec[1] / norm]})
    return {
        "det": det,
        "trace": trace,
        "discriminant": disc,
        "singular": singular,
        "eigen": eigvals,
    }


def triangle_metrics(pts: Dict[str, Tuple[float, float]]) -> Dict[str, Any]:
    A, B, C = pts["A"], pts["B"], pts["C"]
    if any(len(p) != 2 or not all(math.isfinite(v) for v in p) for p in (A, B, C)):
        raise ValueError("Triangle coordinates must be finite pairs")
    twice_area = abs((B[0]-A[0])*(C[1]-A[1]) - (C[0]-A[0])*(B[1]-A[1]))
    if twice_area <= 1e-12:
        raise ValueError("Triangle vertices must be distinct and non-collinear")
    ab = math.dist(A, B)
    bc = math.dist(B, C)
    ca = math.dist(C, A)

    def angle_at(p: Tuple[float, float], q: Tuple[float, float], r: Tuple[float, float]) -> float:
        ux, uy = q[0] - p[0], q[1] - p[1]
        vx, vy = r[0] - p[0], r[1] - p[1]
        denom = (math.hypot(ux, uy) * math.hypot(vx, vy)) or 1e-12
        cos_t = max(-1.0, min(1.0, (ux * vx + uy * vy) / denom))
        return math.degrees(math.acos(cos_t))

    return {
        "sides": {"AB": round(ab, 3), "BC": round(bc, 3), "CA": round(ca, 3)},
        "angles_deg": {
            "A": round(angle_at(A, B, C), 2),
            "B": round(angle_at(B, C, A), 2),
            "C": round(angle_at(C, A, B), 2),
        },
        "perimeter": round(ab + bc + ca, 3),
        "area": round(abs((B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1])) * 0.5, 3),
    }


def solve_simply_supported_beam(
    length: float,
    loads: List[Dict[str, float]],
) -> Dict[str, Any]:
    """Each load: {'x': position, 'fy': downward_positive, 'moment': ccw_positive}."""
    L = float(length)
    if not math.isfinite(L) or L <= 0:
        raise ValueError("Beam length must be finite and positive")
    for load in loads:
        if not all(math.isfinite(float(load.get(k, 0))) for k in ("x", "fy", "moment")) or not 0 <= load.get("x", 0) <= L:
            raise ValueError("Loads must be finite and positioned on the beam")
    sum_fy = sum(item.get("fy", 0.0) for item in loads)
    sum_m_a = sum(
        item.get("fy", 0.0) * item.get("x", 0.0) - item.get("moment", 0.0)
        for item in loads
    )
    rb = sum_m_a / L
    ra = sum_fy - rb

    samples = 40
    envelope: List[Dict[str, float]] = []
    max_moment = 0.0
    positions = {L * i / samples for i in range(samples + 1)}
    for load in loads:
        x = load.get("x", 0.0)
        positions.add(x)
        if x > 0:
            positions.add(math.nextafter(x, 0.0))
        if x < L:
            positions.add(math.nextafter(x, L))
    for x in sorted(positions):
        v = ra - sum(item.get("fy", 0.0) for item in loads if item.get("x", 0.0) <= x)
        m = ra * x - sum(
            item.get("fy", 0.0) * max(0.0, x - item.get("x", 0.0))
            + (item.get("moment", 0.0) if item.get("x", 0.0) <= x else 0.0)
            for item in loads
        )
        max_moment = max(max_moment, abs(m))
        envelope.append({"x": round(x, 3), "shear": round(v, 3), "moment": round(m, 3)})

    return {
        "length": L,
        "reactions": {"R_A": round(ra, 3), "R_B": round(rb, 3)},
        "max_abs_moment": round(max_moment, 3),
        "envelope": envelope,
    }


# =============================================================================
# 3. Themes & Native SVG Compiler (Frozen / Animated / Hydrated IR)
# =============================================================================

THEMES: Dict[str, Dict[str, str]] = {
    "horizon-dark": {
        "bg": "#060b14",
        "panel": "#0d1729",
        "ink": "#eef4ff",
        "muted": "#8da6cc",
        "grid": "#1b2e4d",
        "axis": "#4a72a8",
        "accent": "#5598ff",
        "accent2": "#5eead4",
        "warn": "#f59e0b",
        "halo": "#060b14",
    },
    "daylight": {
        "bg": "#f4f8ff",
        "panel": "#ffffff",
        "ink": "#142238",
        "muted": "#53698a",
        "grid": "#dbe6f6",
        "axis": "#5e7ca8",
        "accent": "#2468c9",
        "accent2": "#0d9488",
        "warn": "#d97706",
        "halo": "#f4f8ff",
    },
    "print-sheet": {
        "bg": "#ffffff",
        "panel": "#ffffff",
        "ink": "#111111",
        "muted": "#444444",
        "grid": "#d4d4d4",
        "axis": "#111111",
        "accent": "#111111",
        "accent2": "#333333",
        "warn": "#111111",
        "halo": "#ffffff",
    },
}


@dataclass
class SceneSpec:
    mode: str = "graph"  # "graph" | "linalg" | "geometry" | "beam"
    theme: str = "horizon-dark"
    export_mode: str = "frozen"  # "frozen" | "animated" | "hydrated"
    title: str = "GRID Study Library Diagram"
    expr: str = "sin(x) * 1.6 + 0.25*x"
    matrix: List[List[float]] = field(default_factory=lambda: [[2.0, 0.6], [0.2, 1.3]])
    triangle: Dict[str, Tuple[float, float]] = field(
        default_factory=lambda: {"A": (-2.5, -1.2), "B": (2.8, -1.0), "C": (0.4, 2.4)}
    )
    congruent_badge: str = "ΔABC ≅ ΔA'B'C' (SAS)"
    beam_length: float = 6.0
    beam_loads: List[Dict[str, float]] = field(
        default_factory=lambda: [{"x": 2.2, "fy": 18.0, "moment": 4.0}, {"x": 4.5, "fy": 10.0, "moment": 0.0}]
    )
    show_grid: bool = True
    show_labels: bool = True


def _svg_label(
    x: float,
    y: float,
    text: str,
    pal: Dict[str, str],
    cls: str = "lbl",
    dx: float = 6.0,
    dy: float = -6.0,
) -> str:
    esc = html.escape(text)
    return (
        f'<g class="label-node">'
        f'<text x="{x + dx:.1f}" y="{y + dy:.1f}" class="{cls} halo" stroke="{pal["halo"]}" stroke-width="4" stroke-linejoin="round">{esc}</text>'
        f'<text x="{x + dx:.1f}" y="{y + dy:.1f}" class="{cls}" fill="{pal["ink"]}">{esc}</text>'
        f"</g>"
    )


def compile_svg(spec: SceneSpec) -> Tuple[str, Dict[str, Any]]:
    pal = THEMES.get(spec.theme, THEMES["horizon-dark"])
    W, H = 960, 540
    ox, oy = W * 0.5, H * 0.55
    scale = 64.0
    meta: Dict[str, Any] = {"mode": spec.mode, "export_mode": spec.export_mode}

    parts: List[str] = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" '
        f'data-grid-mode="{html.escape(spec.mode)}" data-export-mode="{html.escape(spec.export_mode)}">',
        "<defs>",
        '<linearGradient id="horizonGlow" x1="0" y1="0" x2="0" y2="1">'
        f'<stop offset="0%" stop-color="{pal["accent"]}" stop-opacity="0.22"/>'
        f'<stop offset="100%" stop-color="{pal["bg"]}" stop-opacity="0"/>'
        "</linearGradient>",
        f'<marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">'
        f'<path d="M 0 1 L 10 5 L 0 9 z" fill="{pal["accent2"]}"/></marker>',
        "<style>",
        f"svg {{ background: {pal['bg']}; font-family: 'Space Grotesk', system-ui, sans-serif; }}",
        ".grid-line { stroke: " + pal["grid"] + "; stroke-width: 1; }",
        ".axis-line { stroke: " + pal["axis"] + "; stroke-width: 1.5; }",
        ".lbl { font-size: 13px; font-weight: 600; }",
        ".title-lbl { font-size: 15px; font-weight: 700; letter-spacing: 0.04em; }",
        ".halo { paint-order: stroke fill; }",
        (
            "@keyframes dashFlow { to { stroke-dashoffset: -48; } } "
            ".anim-dash { stroke-dasharray: 8 4; animation: dashFlow 2.4s linear infinite; }"
            if spec.export_mode == "animated"
            else ""
        ),
        "</style>",
        "</defs>",
        f'<rect width="{W}" height="{H}" fill="{pal["bg"]}"/>',
        f'<path d="M -40 120 Q {W*0.5} 28 {W+40} 120 L {W+40} 0 L -40 0 Z" fill="url(#horizonGlow)"/>',
    ]

    if spec.show_grid:
        parts.append('<g id="layer-grid">')
        step = scale
        x = ox % step
        while x < W:
            parts.append(f'<line x1="{x:.1f}" y1="0" x2="{x:.1f}" y2="{H}" class="grid-line"/>')
            x += step
        y = oy % step
        while y < H:
            parts.append(f'<line x1="0" y1="{y:.1f}" x2="{W}" y2="{y:.1f}" class="grid-line"/>')
            y += step
        parts.append(f'<line x1="0" y1="{oy:.1f}" x2="{W}" y2="{oy:.1f}" class="axis-line"/>')
        parts.append(f'<line x1="{ox:.1f}" y1="0" x2="{ox:.1f}" y2="{H}" class="axis-line"/>')
        parts.append("</g>")

    parts.append('<g id="layer-content">')

    if spec.mode == "graph":
        ast = parse_ast(spec.expr)
        pts: List[str] = []
        samples = 240
        x_min, x_max = -7.0, 7.0
        connected = False
        for i in range(samples + 1):
            xv = x_min + (x_max - x_min) * i / samples
            try:
                yv = eval_ast(ast, {"x": xv})
            except (ValueError, OverflowError, ZeroDivisionError):
                connected = False
                continue
            if math.isfinite(yv) and abs(yv) < 20:
                sx = ox + xv * scale
                sy = oy - yv * scale
                pts.append(f"{'L' if connected else 'M'}{sx:.1f},{sy:.1f}")
                connected = True
            else:
                connected = False
        dash_cls = ' class="anim-dash"' if spec.export_mode == "animated" else ""
        parts.append(f'<path d="{" ".join(pts)}" fill="none" stroke="{pal["accent"]}" stroke-width="2.6"{dash_cls}/>')
        x0 = 1.2
        try:
            y0 = eval_ast(ast, {"x": x0})
            slope = derivative_central(ast, x0)
        except (ValueError, OverflowError, ZeroDivisionError):
            y0 = slope = math.nan
        if math.isfinite(y0) and math.isfinite(slope):
            tx1, ty1 = x0 - 1.5, y0 - 1.5 * slope
            tx2, ty2 = x0 + 1.5, y0 + 1.5 * slope
            parts.append(
                f'<line x1="{ox+tx1*scale:.1f}" y1="{oy-ty1*scale:.1f}" '
                f'x2="{ox+tx2*scale:.1f}" y2="{oy-ty2*scale:.1f}" stroke="{pal["warn"]}" stroke-width="2"/>'
            )
            parts.append(f'<circle cx="{ox+x0*scale:.1f}" cy="{oy-y0*scale:.1f}" r="5" fill="{pal["accent2"]}"/>')
            if spec.show_labels:
                parts.append(_svg_label(ox + x0 * scale, oy - y0 * scale, f"f'({x0})={slope:.2f}", pal))
        meta["derivative_at_1_2"] = round(slope, 4) if math.isfinite(slope) else None

    elif spec.mode == "linalg":
        info = analyze_matrix_2x2(spec.matrix)
        meta.update(info)
        for col_idx, color in enumerate((pal["accent"], pal["accent2"])):
            vx, vy = spec.matrix[0][col_idx], spec.matrix[1][col_idx]
            parts.append(
                f'<line x1="{ox:.1f}" y1="{oy:.1f}" x2="{ox+vx*scale:.1f}" y2="{oy-vy*scale:.1f}" '
                f'stroke="{color}" stroke-width="3" marker-end="url(#arrow)"/>'
            )
            if spec.show_labels:
                parts.append(_svg_label(ox + vx * scale, oy - vy * scale, f"e{col_idx+1}=({vx:.1f},{vy:.1f})", pal))
        for item in info["eigen"]:
            ex, ey = item["vector"]
            lam = item["lambda"]
            parts.append(
                f'<line x1="{ox-ex*scale*3:.1f}" y1="{oy+ey*scale*3:.1f}" '
                f'x2="{ox+ex*scale*3:.1f}" y2="{oy-ey*scale*3:.1f}" '
                f'stroke="{pal["warn"]}" stroke-width="1.5" stroke-dasharray="6 4"/>'
            )
            if spec.show_labels:
                parts.append(_svg_label(ox + ex * scale * 2.2, oy - ey * scale * 2.2, f"λ={lam:.2f}", pal))

    elif spec.mode == "geometry":
        metrics = triangle_metrics(spec.triangle)
        meta.update(metrics)
        coords = [(k, ox + v[0] * scale, oy - v[1] * scale) for k, v in spec.triangle.items()]
        poly_pts = " ".join(f"{x:.1f},{y:.1f}" for _, x, y in coords)
        parts.append(
            f'<polygon points="{poly_pts}" fill="{pal["accent"]}" fill-opacity="0.14" '
            f'stroke="{pal["accent"]}" stroke-width="2.4"/>'
        )
        # Congruent twin shifted right
        shift_x = 340.0
        twin_pts = " ".join(f"{x+shift_x:.1f},{y:.1f}" for _, x, y in coords)
        parts.append(
            f'<polygon points="{twin_pts}" fill="{pal["accent2"]}" fill-opacity="0.14" '
            f'stroke="{pal["accent2"]}" stroke-width="2.4" stroke-dasharray="7 4"/>'
        )
        if spec.show_labels:
            for k, x, y in coords:
                parts.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="4.5" fill="{pal["ink"]}"/>')
                parts.append(_svg_label(x, y, k, pal))
                parts.append(f'<circle cx="{x+shift_x:.1f}" cy="{y:.1f}" r="4.5" fill="{pal["accent2"]}"/>')
                parts.append(_svg_label(x + shift_x, y, f"{k}'", pal))
            parts.append(_svg_label(W * 0.5 - 120, 68, spec.congruent_badge, pal, cls="title-lbl", dx=0, dy=0))

    elif spec.mode == "beam":
        sol = solve_simply_supported_beam(spec.beam_length, spec.beam_loads)
        meta.update(sol)
        bx0, bx1 = 140.0, W - 140.0
        by = 230.0
        parts.append(f'<line x1="{bx0:.1f}" y1="{by:.1f}" x2="{bx1:.1f}" y2="{by:.1f}" stroke="{pal["ink"]}" stroke-width="6"/>')
        # Pin & roller supports
        parts.append(f'<polygon points="{bx0},{by} {bx0-16},{by+28} {bx0+16},{by+28}" fill="{pal["accent"]}"/>')
        parts.append(f'<circle cx="{bx1}" cy="{by+14}" r="12" fill="none" stroke="{pal["accent2"]}" stroke-width="3"/>')
        for ld in spec.beam_loads:
            lx = bx0 + (ld["x"] / spec.beam_length) * (bx1 - bx0)
            parts.append(
                f'<line x1="{lx:.1f}" y1="{by-75:.1f}" x2="{lx:.1f}" y2="{by-6:.1f}" '
                f'stroke="{pal["warn"]}" stroke-width="3" marker-end="url(#arrow)"/>'
            )
            if spec.show_labels:
                parts.append(_svg_label(lx, by - 82, f"{ld['fy']:.0f} kN", pal))
        # Bending moment curve
        m_max = max(1.0, sol["max_abs_moment"])
        m_pts: List[str] = []
        for row in sol["envelope"]:
            mx = bx0 + (row["x"] / spec.beam_length) * (bx1 - bx0)
            my = 415.0 - (row["moment"] / m_max) * 75.0
            m_pts.append(f"{'M' if not m_pts else 'L'}{mx:.1f},{my:.1f}")
        parts.append(f'<line x1="{bx0:.1f}" y1="415" x2="{bx1:.1f}" y2="415" class="axis-line"/>')
        parts.append(f'<path d="{" ".join(m_pts)}" fill="none" stroke="{pal["accent2"]}" stroke-width="2.5"/>')
        if spec.show_labels:
            parts.append(_svg_label(bx0, by + 56, f"R_A={sol['reactions']['R_A']} kN", pal))
            parts.append(_svg_label(bx1 - 90, by + 56, f"R_B={sol['reactions']['R_B']} kN", pal))
            parts.append(_svg_label(bx0, 330, f"BMD (max |M|={sol['max_abs_moment']} kNm)", pal))

    parts.append("</g>")
    if spec.show_labels:
        parts.append(_svg_label(24, 34, spec.title, pal, cls="title-lbl", dx=0, dy=0))
    parts.append("</svg>")
    svg_str = "\n".join(parts)

    if spec.export_mode == "hydrated":
        meta["ir_bundle"] = {
            "mode": spec.mode,
            "theme": spec.theme,
            "expr": spec.expr,
            "matrix": spec.matrix,
            "beam_length": spec.beam_length,
            "beam_loads": spec.beam_loads,
        }
    return svg_str, meta


def write_styled_html_bundle(out_path: Path, spec: SceneSpec) -> None:
    svg_markup, meta = compile_svg(spec)
    pal = THEMES.get(spec.theme, THEMES["horizon-dark"])
    doc = f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<title>{html.escape(spec.title)} — GRID OmniStudio</title>
<style>
  body {{ margin:0; background:{pal['bg']}; color:{pal['ink']}; font-family:system-ui,sans-serif; padding:24px; }}
  .wrap {{ max-width:1040px; margin:0 auto; display:grid; gap:16px; }}
  .card {{ background:{pal['panel']}; border:1px solid {pal['grid']}; border-radius:14px; padding:16px; }}
  svg {{ width:100%; height:auto; border-radius:10px; display:block; }}
  pre {{ margin:0; overflow:auto; font-size:12px; color:{pal['muted']}; }}
  @media print {{ body {{ background:#fff; color:#000; padding:0; }} .no-print {{ display:none; }} }}
</style>
</head>
<body>
  <div class="wrap">
    <div class="card">{svg_markup}</div>
    <div class="card no-print"><pre>{html.escape(json.dumps(meta, indent=2))}</pre></div>
  </div>
</body>
</html>
"""
    out_path.write_text(doc, encoding="utf-8")


# =============================================================================
# 4. Stdlib Unit Tests (Run with: python3 grid_omnistudio.py --test)
# =============================================================================

class TestGridOmniStudio(unittest.TestCase):
    def test_ast_implicit_mul_and_derivative(self) -> None:
        ast = parse_ast("2x^2 + 3x + 1")
        self.assertAlmostEqual(eval_ast(ast, {"x": 2.0}), 15.0)
        self.assertAlmostEqual(derivative_central(ast, 2.0), 11.0, places=4)

    def test_ast_rejects_unknown_identifier(self) -> None:
        ast = parse_ast("evil_var + 1")
        with self.assertRaises(MathParseError):
            eval_ast(ast, {"x": 1.0})

    def test_linalg_det_and_singular(self) -> None:
        info = analyze_matrix_2x2([[2.0, 0.0], [0.0, 3.0]])
        self.assertAlmostEqual(info["det"], 6.0)
        self.assertFalse(info["singular"])
        sing = analyze_matrix_2x2([[1.0, 2.0], [2.0, 4.0]])
        self.assertTrue(sing["singular"])

    def test_beam_equilibrium(self) -> None:
        sol = solve_simply_supported_beam(6.0, [{"x": 3.0, "fy": 12.0, "moment": 0.0}])
        self.assertAlmostEqual(sol["reactions"]["R_A"], 6.0)
        self.assertAlmostEqual(sol["reactions"]["R_B"], 6.0)

    def test_svg_export_modes(self) -> None:
        for mode in ("graph", "linalg", "geometry", "beam"):
            for exp_mode in ("frozen", "animated", "hydrated"):
                svg, meta = compile_svg(SceneSpec(mode=mode, export_mode=exp_mode))
                self.assertIn("<svg", svg)
                self.assertEqual(meta["export_mode"], exp_mode)


def main() -> None:
    parser = argparse.ArgumentParser(description="GRID OmniStudio Python compiler")
    parser.add_argument("--mode", choices=["graph", "linalg", "geometry", "beam"], default="graph")
    parser.add_argument("--theme", choices=list(THEMES.keys()), default="horizon-dark")
    parser.add_argument("--export-mode", choices=["frozen", "animated", "hydrated"], default="frozen")
    parser.add_argument("--expr", default="sin(x) * 1.6 + 0.25*x")
    parser.add_argument("--out", default="grid_output.svg")
    parser.add_argument("--html-out", default="")
    parser.add_argument("--test", action="store_true", help="Run built-in unittest suite")
    args = parser.parse_args()

    if args.test:
        suite = unittest.defaultTestLoader.loadTestsFromTestCase(TestGridOmniStudio)
        res = unittest.TextTestRunner(verbosity=2).run(suite)
        raise SystemExit(0 if res.wasSuccessful() else 1)

    spec = SceneSpec(
        mode=args.mode,
        theme=args.theme,
        export_mode=args.export_mode,
        expr=args.expr,
    )
    svg_str, meta = compile_svg(spec)
    Path(args.out).write_text(svg_str, encoding="utf-8")
    if args.html_out:
        write_styled_html_bundle(Path(args.html_out), spec)
    print(json.dumps({"svg_path": args.out, "meta_keys": sorted(meta.keys())}, indent=2))


if __name__ == "__main__":
    main()