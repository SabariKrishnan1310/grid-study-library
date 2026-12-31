"use client";

import { useState } from "react";

export function AreaExplorer() {
  const [shape, setShape] = useState<"rectangle" | "sector">("rectangle");
  const [length, setLength] = useState(8);
  const [width, setWidth] = useState(3);
  const [angle, setAngle] = useState(60);
  const radius = length * 10;
  const radians = angle * Math.PI / 180;
  const endX = 160 + radius * Math.cos(radians);
  const endY = 120 - radius * Math.sin(radians);
  const sector = shape === "sector";
  const area = sector ? angle / 360 * Math.PI * length ** 2 : length * width;
  const perimeter = sector ? angle / 360 * 2 * Math.PI * length + 2 * length : 2 * (length + width);
  return (
    <section className="area-explorer study-panel" aria-label="Interactive perimeter and area explorer">
      <span className="eyebrow">Interactive study model</span>
      <h2>Explore the boundary</h2>
      <label>
        Figure
        <select value={shape} onChange={(event) => setShape(event.target.value as typeof shape)}>
          <option value="rectangle">Rectangle</option>
          <option value="sector">Circular sector</option>
        </select>
      </label>
      <svg viewBox="0 0 320 250" role="img" aria-label={sector
        ? `Sector with radius ${length} and angle ${angle} degrees`
        : `Rectangle with length ${length} and width ${width}`}>
        <defs>
          <pattern id="area-grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M10 0H0V10" fill="none" stroke="#6298cb" strokeWidth=".6" />
          </pattern>
        </defs>
        {sector ? <>
          <path d={`M160 120 L${160 + radius} 120 A${radius} ${radius} 0 ${angle > 180 ? 1 : 0} 0 ${endX} ${endY} Z`}
            fill="#70aafa55" stroke="#4c92e8" strokeWidth="2.5" />
          <text x="160" y="226" textAnchor="middle" fill="currentColor" fontSize="15">r = {length} · θ = {angle}°</text>
        </> : <>
          <rect x={160 - length * 9} y={120 - width * 9} width={length * 18} height={width * 18}
            fill="#70aafa33" stroke="#4c92e8" strokeWidth="2.5" />
          <rect x={160 - length * 9} y={120 - width * 9} width={length * 18} height={width * 18}
            fill="url(#area-grid)" />
          <text x="160" y="226" textAnchor="middle" fill="currentColor" fontSize="15">{length} × {width}</text>
        </>}
      </svg>
      <label>
        {sector ? "Radius" : "Length"} · {length} units
        <input type="range" min="1" max="10" value={length} onChange={(event) => setLength(+event.target.value)} />
      </label>
      {sector ? <label>
        Central angle · {angle}°
        <input type="range" min="15" max="345" step="15" value={angle} onChange={(event) => setAngle(+event.target.value)} />
      </label> : <label>
        Width · {width} units
        <input type="range" min="1" max="10" value={width} onChange={(event) => setWidth(+event.target.value)} />
      </label>}
      <div className="workspace-stats" aria-live="polite">
        <div><strong>Area</strong><span>{area.toFixed(2)} square units</span></div>
        <div><strong>Perimeter</strong><span>{perimeter.toFixed(2)} units</span></div>
      </div>
      <p>{sector ? "The boundary includes the arc and both radii." : "The boundary includes all four sides."}</p>
      <button type="button" onClick={() => { setShape("rectangle"); setLength(8); setWidth(3); setAngle(60); }}>Reset model</button>
    </section>
  );
}
