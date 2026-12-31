"use client";
import { useState } from "react";
export function GeometryLab() {
  const [shape, setShape] = useState<"circle" | "rectangle">("circle"),
    [a, setA] = useState(5),
    [b, setB] = useState(3);
  const circle = shape === "circle";
  return (
    <main className="page study-workspace">
      <div className="page-title">
        <span className="eyebrow">Visual laboratory</span>
        <h1>Formula Atlas</h1>
        <p>
          Explore how dimensions change perimeter and area. All measurements use
          the same length unit.
        </p>
      </div>
      <section className="study-panel">
        <label>
          Shape
          <select
            value={shape}
            onChange={(e) => setShape(e.target.value as typeof shape)}
          >
            <option value="circle">Circle</option>
            <option value="rectangle">Rectangle</option>
          </select>
        </label>
        <svg
          viewBox="0 0 320 230"
          role="img"
          aria-label={
            circle
              ? "Circle with radius " + a
              : "Rectangle with sides " + a + " and " + b
          }
          style={{
            width: "100%",
            maxWidth: 520,
            display: "block",
            margin: "auto",
          }}
        >
          {circle ? (
            <>
              <circle
                cx="160"
                cy="108"
                r={a * 8}
                fill="#5598ff33"
                stroke="#5598ff"
                strokeWidth="2"
              />
              <path
                d={`M160 108h${a * 8}`}
                stroke="currentColor"
                strokeDasharray="4 3"
              />
              <text x="160" y="218" fill="currentColor" textAnchor="middle">
                r = {a}
              </text>
            </>
          ) : (
            <>
              <rect
                x={160 - a * 6}
                y={108 - b * 5}
                width={a * 12}
                height={b * 10}
                fill="#5598ff33"
                stroke="#5598ff"
                strokeWidth="2"
              />
              <text x="160" y="218" fill="currentColor" textAnchor="middle">
                {a} × {b}
              </text>
            </>
          )}
        </svg>
        <label>
          {circle ? "Radius" : "Length"} · {a}
          <input
            type="range"
            min="1"
            max="10"
            value={a}
            onChange={(e) => setA(+e.target.value)}
          />
        </label>
        {!circle && (
          <label>
            Width · {b}
            <input
              type="range"
              min="1"
              max="10"
              value={b}
              onChange={(e) => setB(+e.target.value)}
            />
          </label>
        )}
        <div className="workspace-stats">
          <div>
            <strong>{circle ? "πr²" : "l × w"}</strong>
            <span>
              Area · {(circle ? Math.PI * a * a : a * b).toFixed(2)} square
              units
            </span>
          </div>
          <div>
            <strong>{circle ? "2πr" : "2(l + w)"}</strong>
            <span>
              Perimeter · {(circle ? 2 * Math.PI * a : 2 * (a + b)).toFixed(2)}{" "}
              units
            </span>
          </div>
        </div>
        <button
          onClick={() => {
            setA(5);
            setB(3);
            setShape("circle");
          }}
        >
          Reset explorer
        </button>
      </section>
    </main>
  );
}
