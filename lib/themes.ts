import type { Theme } from "./types";
const make = (
  name: string,
  bg: string,
  ink: string,
  accent: string,
  end: string,
  font = "sans",
): Theme => ({
  name,
  bg,
  ink,
  accent,
  end,
  gradient: "linear",
  font,
  size: 18,
  space: 1.7,
  width: 740,
});
export const presets: Theme[] = [
  make("GRID Horizon", "#101827", "#eef3ff", "#569aff", "#182e55"),
  make("Daylight", "#f4f8ff", "#162238", "#2468c9", "#dceaff"),
  make("Night", "#14171d", "#e3e6ec", "#8caafa", "#222934"),
  make("Minimalism", "#ffffff", "#202020", "#555555", "#ffffff"),
  make("Swiss Style", "#f8f7f3", "#171717", "#d52b26", "#eeeae1"),
  make("Neo Swiss", "#172039", "#f8f4ff", "#ae8cff", "#334d87"),
  make("Editorial Style", "#faf7f0", "#24211e", "#785337", "#eee6d7", "serif"),
  make("Aurora", "#10252a", "#e2fff4", "#63e3c2", "#393063"),
  make("Solar", "#fff1d7", "#402a16", "#ad4e16", "#f4c77a"),
  make("Monochrome", "#161616", "#f1f1f1", "#bdbdbd", "#333333"),
];
