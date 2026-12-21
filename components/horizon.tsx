export function Horizon({ accent = "#438dff" }: { accent?: string }) {
  return (
    <svg
      className="horizon-art"
      viewBox="0 0 1440 480"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#080e19" />
          <stop offset=".66" stopColor="#142844" />
          <stop offset="1" stopColor="#254e83" />
        </linearGradient>
        <radialGradient id="glow">
          <stop stopColor="#9cdaff" stopOpacity=".95" />
          <stop offset=".22" stopColor={accent} stopOpacity=".65" />
          <stop offset="1" stopColor="#1952bf" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ground" x2="0" y2="1">
          <stop stopColor="#172d4b" />
          <stop offset="1" stopColor="#080e18" />
        </linearGradient>
        <linearGradient id="orbit" x2="1" y2="1">
          <stop stopColor="#c5e4ff" stopOpacity=".8" />
          <stop offset=".55" stopColor={accent} stopOpacity=".4" />
          <stop offset="1" stopColor={accent} stopOpacity=".05" />
        </linearGradient>
        <filter id="haze">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <pattern id="grain" width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r=".5" fill="#c3dcff" opacity=".22" />
        </pattern>
      </defs>
      <rect width="1440" height="480" fill="url(#sky)" />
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
      <g
        fill="none"
        stroke="url(#orbit)"
        transform="translate(1110 170) rotate(-19)"
      >
        {[0, 1, 2, 3].map((i) => (
          <ellipse
            key={i}
            rx={100 + i * 26}
            ry={49 + i * 13}
            strokeWidth={i === 0 ? 1.5 : 0.8}
          />
        ))}
        <path d="M-190 0H190 M0 -100V100" strokeDasharray="3 7" opacity=".7" />
        <circle cx="126" cy="0" r="3" fill="#c6e2ff" stroke="none" />
      </g>
      <ellipse cx="1050" cy="325" rx="590" ry="110" fill="url(#glow)" />
      <path
        d="M-80 412 Q650 244 1520 323"
        stroke={accent}
        strokeWidth="24"
        fill="none"
        filter="url(#haze)"
      />
      <path
        d="M-80 412 Q650 244 1520 323 L1520 500 H-80Z"
        fill="url(#ground)"
      />
      <path
        d="M-80 412 Q650 244 1520 323"
        stroke={accent}
        strokeWidth="5"
        fill="none"
      />
      <path
        d="M-80 412 Q650 244 1520 323"
        stroke="#c5edff"
        strokeWidth="1.5"
        fill="none"
      />
      <g stroke="#87baff" strokeWidth=".7" opacity=".16" fill="none">
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={`M-80 ${426 + i * 13} Q650 ${258 + i * 13} 1520 ${337 + i * 13}`}
          />
        ))}
      </g>
      <rect width="1440" height="480" fill="url(#grain)" opacity=".4" />
    </svg>
  );
}
