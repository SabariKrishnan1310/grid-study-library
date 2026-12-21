import type { Theme } from "./types";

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
