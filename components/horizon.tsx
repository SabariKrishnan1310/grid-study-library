export function Horizon({accent="#438dff"}:{accent?:string}){return <svg className="horizon-art" viewBox="0 0 1440 460" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <defs>
 <linearGradient id="sky" x2="0" y2="1"><stop stopColor="#080e19"/><stop offset=".68" stopColor="#142844"/><stop offset="1" stopColor="#254e83"/></linearGradient>
 <radialGradient id="glow"><stop stopColor="#78caff" stopOpacity=".9"/><stop offset=".24" stopColor="#367dff" stopOpacity=".6"/><stop offset="1" stopColor="#1952bf" stopOpacity="0"/></radialGradient>
 <linearGradient id="ground" x2="0" y2="1"><stop stopColor="#12233c"/><stop offset="1" stopColor="#080e18"/></linearGradient>
 <filter id="blur"><feGaussianBlur stdDeviation="10"/></filter>
 <pattern id="grain" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".55" fill="#b9d6ff" opacity=".18"/></pattern>
 </defs>
 <rect width="1440" height="460" fill="url(#sky)"/>
 {Array.from({length:85},(_,i)=><circle key={i} cx={(i*173+43)%1440} cy={(i*67+17)%290} r={i%7===0?1.3:.65} fill="#bbd6ff" opacity={.12+(i%5)*.07}/>)}
 <ellipse cx="1030" cy="312" rx="600" ry="130" fill="url(#glow)"/>
 <path d="M-80 386 Q670 220 1520 322" stroke="#2678ff" strokeWidth="24" fill="none" filter="url(#blur)"/>
 <path d="M-80 386 Q670 220 1520 322 L1520 490 H-80Z" fill="url(#ground)"/>
 <path d="M-80 386 Q670 220 1520 322" stroke={accent} strokeWidth="5" fill="none"/>
 <path d="M-80 386 Q670 220 1520 322" stroke="#b7e8ff" strokeWidth="1.8" fill="none"/>
 <rect width="1440" height="460" fill="url(#grain)" opacity=".35"/>
 </svg>}
