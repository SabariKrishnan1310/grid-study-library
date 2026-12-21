"use client";
import { ArrowRight, Search } from "lucide-react";
import { useGrid } from "./shell";
export function HomeSearch() {
  const { search } = useGrid();
  return (
    <button className="hero-search" onClick={search}>
      <Search size={20} />
      <span>Find a topic, chapter or subject</span>
      <ArrowRight size={20} />
    </button>
  );
}
export function SubjectArt({ index }: { index: number }) {
  return (
    <svg
      className="subject-art"
      viewBox="0 0 240 105"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.1" opacity=".72">
        {index % 5 === 0
          ? Array.from({ length: 5 }, (_, i) => (
              <ellipse
                key={i}
                cx="120"
                cy="53"
                rx={20 + i * 11}
                ry={12 + i * 7}
                transform={"rotate(" + i * 35 + " 120 53)"}
              />
            ))
          : index % 5 === 1
            ? Array.from({ length: 7 }, (_, i) => (
                <path
                  key={i}
                  d={
                    "M" +
                    (45 + i * 13) +
                    " 90 L120 " +
                    (10 + i * 3) +
                    " L" +
                    (195 - i * 13) +
                    " 90 Z"
                  }
                />
              ))
            : index % 5 === 2
              ? Array.from({ length: 7 }, (_, i) => (
                  <path
                    key={i}
                    d={
                      "M" +
                      (48 + i * 8) +
                      " " +
                      (19 + i * 8) +
                      " Q90 " +
                      (10 + i * 8) +
                      " 120 " +
                      (30 + i * 8) +
                      " Q150 " +
                      (10 + i * 8) +
                      " " +
                      (192 - i * 8) +
                      " " +
                      (19 + i * 8)
                    }
                  />
                ))
              : index % 5 === 3
                ? Array.from({ length: 6 }, (_, i) => (
                    <polygon
                      key={i}
                      points={`120,${8 + i * 6} ${180 - i * 8},53 120,${98 - i * 6} ${60 + i * 8},53`}
                    />
                  ))
                : Array.from({ length: 7 }, (_, i) => (
                    <path
                      key={i}
                      d={`M${50 + i * 21} 12 V94 M40 ${16 + i * 12} H200`}
                    />
                  ))}
      </g>
      <circle cx="120" cy="53" r="3" fill="currentColor" />
    </svg>
  );
}
