export const readinessValues = ["Unread", "In review", "Exam-ready"] as const;
export type Readiness = (typeof readinessValues)[number];
export type Resume = { id: string; opened: number };
export function validReadiness(value: unknown): Record<string, Readiness> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.fromEntries(
    Object.entries(value).filter(
      ([id, status]) =>
        /^[a-z0-9-]{1,200}$/.test(id) &&
        readinessValues.includes(status as Readiness),
    ),
  ) as Record<string, Readiness>;
}
export function validResume(value: unknown): Resume | null {
  if (!value || typeof value !== "object") return null;
  const r = value as Record<string, unknown>;
  return typeof r.id === "string" &&
    /^[a-z0-9-]{1,200}$/.test(r.id) &&
    typeof r.opened === "number" &&
    Number.isFinite(r.opened) &&
    r.opened > 0
    ? { id: r.id, opened: r.opened }
    : null;
}
export function validProgress(value: unknown): Record<string, number> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  return Object.fromEntries(
    Object.entries(value).filter(
      ([id, n]) =>
        /^[a-z0-9-]{1,200}$/.test(id) &&
        typeof n === "number" &&
        Number.isFinite(n) &&
        n >= 0 &&
        n <= 100,
    ),
  );
}

export function validRecent(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return [
    ...new Set(
      value.filter(
        (id): id is string =>
          typeof id === "string" && /^[a-z0-9-]{1,200}$/.test(id),
      ),
    ),
  ].slice(0, 20);
}
