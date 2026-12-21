import type { Theme } from "./types";
import { presets } from "./themes";

/** WCAG relative luminance for six-digit RGB colours. */
function luminance(hex: string): number {
  const channels = [1, 3, 5].map((offset) => {
    const value = parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}

export function isDarkColor(hex: string): boolean {
  return luminance(hex) < 0.18;
}

function onAccent(hex: string): string {
  const light = luminance(hex);
  return (light + 0.05) / 0.05 >= 1.05 / (light + 0.05) ? "#101010" : "#ffffff";
}

const namedFonts: Record<string, string> = {
  "Editorial Style": '"Newsreader", Georgia, serif',
  "Swiss Style": '"IBM Plex Sans", sans-serif',
  "Neo Swiss": '"Manrope", sans-serif',
  Minimalism: '"Manrope", sans-serif',
  "GRID Horizon": "var(--grid-sans), system-ui, sans-serif",
};

export function themeBackground(theme: Theme) {
  const { bg, end, mid, angle = 135 } = theme;
  return theme.gradient === "none"
    ? bg
    : theme.gradient === "radial"
      ? `radial-gradient(ellipse at center,${mid || end},${bg})`
      : `linear-gradient(${angle}deg,${bg},${mid || end},${end})`;
}

export function themeFont(theme: Theme) {
  return theme.font === "serif"
    ? '"Newsreader", Georgia, serif'
    : theme.font === "mono"
      ? '"IBM Plex Mono", monospace'
      : namedFonts[theme.name] || "var(--grid-sans), system-ui, sans-serif";
}

/** Set layout-sensitive reading tokens before the first paint. The hydrated
 * application subsequently validates and applies the complete theme. */
export function themeBootstrap() {
  return `(function(){try{
    var presets=${JSON.stringify(presets.slice(0, 2))}, fonts=${JSON.stringify(namedFonts)};
    var theme=matchMedia("(prefers-color-scheme: dark)").matches?presets[0]:presets[1];
    var saved=null;
    try { saved=JSON.parse(localStorage.getItem("grid-state-v1")||"null"); } catch(e) {}
    var t=saved&&saved.theme;
    var color=function(v){return typeof v==="string"&&/^#[0-9a-f]{6}$/i.test(v)};
    if(t&&typeof t.name==="string"&&t.name.trim().length>0&&t.name.length<=80&&
      ["sans","serif","mono"].includes(t.font)&&["linear","none","radial"].includes(t.gradient)&&
      Number.isFinite(t.size)&&t.size>=14&&t.size<=28&&
      Number.isFinite(t.space)&&t.space>=1.2&&t.space<=2.4&&
      Number.isFinite(t.width)&&t.width>=480&&t.width<=1000&&
      [t.bg,t.ink,t.accent,t.end].every(color)&&(t.mid===undefined||color(t.mid))&&
      (t.angle===undefined||(Number.isFinite(t.angle)&&t.angle>=0&&t.angle<=360))) theme=t;
    var root=document.documentElement;
    root.dataset.style=theme.name.toLowerCase().replaceAll(" ","-");
    root.style.setProperty("--read-font",theme.font==="serif"?'"Newsreader", Georgia, serif':
      theme.font==="mono"?'"IBM Plex Mono", monospace':fonts[theme.name]||"var(--grid-sans), system-ui, sans-serif");
    root.style.setProperty("--read-size",theme.size+"px");
    root.style.setProperty("--read-line",String(theme.space));
    root.style.setProperty("--read-width",theme.width+"px");
  }catch(e){}})();`;
}

export function applyTheme(theme: Theme, root = document.documentElement) {
  const { bg, ink, accent, end } = theme;
  const background = themeBackground(theme);
  const font = themeFont(theme);

  const tokens: Record<string, string> = {
    "--bg": bg,
    "--ink": ink,
    "--accent": accent,
    "--on-accent": onAccent(accent),
    "--surface": `color-mix(in srgb, ${bg} 92%, ${ink})`,
    "--surface2": `color-mix(in srgb, ${bg} 84%, ${ink})`,
    "--line": `color-mix(in srgb, ${bg} 77%, ${ink})`,
    "--muted": `color-mix(in srgb, ${ink} 72%, ${bg})`,
    "--read-bg": bg,
    "--read-ink": ink,
    "--read-accent": accent,
    "--read-end": end,
    "--read-background": background,
    "--read-font": font,
    "--read-size": `${theme.size}px`,
    "--read-line": String(theme.space),
    "--read-width": `${theme.width}px`,
  };
  for (const [name, value] of Object.entries(tokens))
    root.style.setProperty(name, value);
  root.dataset.style = theme.name.toLowerCase().replaceAll(" ", "-");
  root.dataset.scheme = isDarkColor(bg) ? "dark" : "light";
}
