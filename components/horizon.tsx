"use client";
import { useEffect, useId, useRef } from "react";

/** A static, server-rendered scene. Scroll only updates compositor transforms. */
export function Horizon({ accent = "#438dff" }: { accent?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const id = useId().replace(/:/g, "");
  const paint = (name: string) => `url(#${id}-${name})`;
  useEffect(() => {
    const scene = ref.current;
    if (!scene) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let pointerX = 0,
      pointerY = 0;
    const hero = scene.parentElement;
    const pointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const bounds = hero?.getBoundingClientRect();
      if (!bounds) return;
      pointerX =
        (event.clientX - bounds.left) / Math.max(1, bounds.width) - 0.5;
      pointerY =
        (event.clientY - bounds.top) / Math.max(1, bounds.height) - 0.5;
      schedule();
    };
    const leave = () => {
      pointerX = 0;
      pointerY = 0;
      schedule();
    };
    const draw = () => {
      frame = 0;
      if (document.hidden || motion.matches) return;
      const bounds = scene.getBoundingClientRect();
      const progress = Math.max(
        0,
        Math.min(1, -bounds.top / Math.max(1, bounds.height)),
      );
      scene.style.setProperty("--descent", String(progress));
      scene.style.setProperty("--pointer-x", pointerX * 16 + "px");
      scene.style.setProperty("--pointer-y", pointerY * 10 + "px");
    };
    const schedule = () => {
      if (!document.hidden && !motion.matches && !frame)
        frame = requestAnimationFrame(draw);
    };
    const sync = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      scene.classList.toggle(
        "motion-paused",
        document.hidden || motion.matches,
      );
      if (motion.matches) scene.style.setProperty("--descent", "0");
      else schedule();
    };
    hero?.addEventListener("pointermove", pointer, { passive: true });
    hero?.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    sync();
    return () => {
      if (frame) cancelAnimationFrame(frame);
      hero?.removeEventListener("pointermove", pointer);
      hero?.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
    };
  }, []);
  return (
    <svg
      ref={ref}
      className="horizon-art"
      viewBox="0 0 1440 480"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id + "-sky"} x2="0" y2="1">
          <stop className="sky-top" stopColor="#080e19" />
          <stop className="sky-mid" offset=".68" stopColor="#142844" />
          <stop className="sky-end" offset="1" stopColor="#254e83" />
        </linearGradient>
        <radialGradient id={id + "-glow"}>
          <stop className="glow-core" stopColor="#c0ecff" stopOpacity=".95" />
          <stop
            className="glow-mid"
            offset=".22"
            stopColor={accent}
            stopOpacity=".65"
          />
          <stop offset="1" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id + "-ground"} x2="0" y2="1">
          <stop className="ground-top" stopColor="#172d4b" />
          <stop className="ground-end" offset="1" stopColor="#080e18" />
        </linearGradient>
        <linearGradient id={id + "-edge"}>
          <stop stopColor={accent} stopOpacity=".08" />
          <stop offset=".65" stopColor="#bcecff" />
          <stop offset="1" stopColor={accent} stopOpacity=".08" />
        </linearGradient>
        <filter id={id + "-haze"} x="-20%" y="-100%" width="140%" height="300%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>
      <rect width="1440" height="480" fill={paint("sky")} />
      <g className="orbital-stars">
        {Array.from({ length: 145 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 173 + 43) % 1440}
            cy={(i * 67 + 17) % 310}
            r={i % 9 === 0 ? 1.5 : 0.65}
            fill="#c6e2ff"
            opacity={0.15 + (i % 5) * 0.07}
          />
        ))}
      </g>
      <g className="shooting-star">
        <path d="M0 0 L-85 28" stroke="#bde8ff" strokeWidth="1.5" />
        <circle r="2" fill="#e5f6ff" />
      </g>
      <g
        className="orbital-reticle"
        fill="none"
        stroke={accent}
        strokeWidth="1"
      >
        <g transform="translate(1110 170) rotate(-19)">
          {[0, 1, 2, 3].map((i) => (
            <ellipse
              key={i}
              rx={100 + i * 26}
              ry={49 + i * 13}
              opacity={0.8 - i * 0.17}
            />
          ))}
          <path d="M-190 0H190 M0 -100V100" strokeDasharray="3 7" />
          <circle cx="126" r="3" fill="#c6e2ff" />
        </g>
      </g>
      <g
        className="orbital-clouds"
        fill="none"
        stroke="#add8ff"
        strokeWidth="2"
        opacity=".16"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M${680 + i * 58} ${235 + i * 13} Q1050 ${191 + i * 16} 1510 ${245 + i * 13}`}
          />
        ))}
      </g>
      <g className="orbital-ground">
        <ellipse cx="1050" cy="325" rx="590" ry="110" fill={paint("glow")} />
        <path
          d="M-80 396 Q650 228 1520 307"
          stroke={accent}
          strokeWidth="3"
          opacity=".35"
          fill="none"
        />
        <path
          d="M-80 412 Q650 244 1520 323"
          stroke={paint("edge")}
          strokeWidth="25"
          fill="none"
          filter={paint("haze")}
        />
        <path
          d="M-80 412 Q650 244 1520 323 L1520 500 H-80Z"
          fill={paint("ground")}
        />
        <path
          d="M-80 412 Q650 244 1520 323"
          stroke={paint("edge")}
          strokeWidth="2"
          fill="none"
        />
        <g className="city-lights" fill="#c7ebff">
          {Array.from({ length: 150 }, (_, i) => {
            const x = 490 + ((i * 71) % 950);
            const t = (x + 80) / 1600;
            const y =
              (1 - t) ** 2 * 412 +
              2 * (1 - t) * t * 244 +
              t * t * 323 +
              5 +
              ((i * 17) % 22);
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={i % 7 === 0 ? 1.25 : 0.65}
                opacity={0.2 + (i % 4) * 0.16}
              />
            );
          })}
        </g>
        <g stroke={accent} strokeWidth=".7" opacity=".24" fill="none">
          {[0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={`M-80 ${426 + i * 13} Q650 ${258 + i * 13} 1520 ${337 + i * 13}`}
            />
          ))}
          {Array.from({ length: 22 }, (_, i) => (
            <path key={i} d={`M${620 + i * 25} 350 L${-400 + i * 110} 500`} />
          ))}
        </g>
      </g>
    </svg>
  );
}
