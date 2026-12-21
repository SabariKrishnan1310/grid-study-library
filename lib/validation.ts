import type { Theme } from "./types";

const color = (value: unknown): value is string =>
  typeof value === "string" && /^#[0-9a-f]{6}$/i.test(value);

export function isTheme(value: unknown): value is Theme {
  if (!value || typeof value !== "object") return false;
  const t = value as Record<string, unknown>;
  const range = (key: string, min: number, max: number) =>
    typeof t[key] === "number" &&
    Number.isFinite(t[key]) &&
    t[key] >= min &&
    t[key] <= max;
  return (
    typeof t.name === "string" &&
    t.name.trim().length > 0 &&
    t.name.length <= 80 &&
    ["bg", "ink", "accent", "end"].every((key) => color(t[key])) &&
    (t.mid === undefined || color(t.mid)) &&
    (t.angle === undefined || range("angle", 0, 360)) &&
    ["sans", "serif", "mono"].includes(String(t.font)) &&
    ["linear", "none", "radial"].includes(String(t.gradient)) &&
    range("size", 14, 28) &&
    range("space", 1.2, 2.4) &&
    range("width", 480, 1000)
  );
}

export type HomeConfig = {
  headline: string;
  subtitle: string;
  hero: string;
  accent: string;
  featuredSubjects: string[];
  sections: string[];
};

export function isHomeConfig(value: unknown): value is HomeConfig {
  if (!value || typeof value !== "object") return false;
  const c = value as Record<string, unknown>;
  return (
    typeof c.headline === "string" &&
    c.headline.trim().length > 0 &&
    c.headline.length <= 160 &&
    typeof c.subtitle === "string" &&
    c.subtitle.length <= 600 &&
    ["horizon", "gradient", "plain"].includes(String(c.hero)) &&
    color(c.accent) &&
    Array.isArray(c.featuredSubjects) &&
    c.featuredSubjects.length <= 100 &&
    c.featuredSubjects.every((s) => typeof s === "string" && s.length <= 100) &&
    Array.isArray(c.sections) &&
    c.sections.length > 0 &&
    c.sections.every((s) => ["subjects", "exams", "recent"].includes(s)) &&
    new Set(c.sections).size === c.sections.length
  );
}
