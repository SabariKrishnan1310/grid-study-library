import type { Chapter } from "./types";
const clean = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
export function chapterGroups(items: Chapter[]) {
  const groups = new Map<
    string,
    { title: string; number: number; items: Chapter[] }
  >();
  for (const c of items) {
    let title = c.title
      .replace(/^Grade 9 (Geography|History|geograph)\s*/i, "")
      .replace(/ GRID$/i, "");
    let key = clean(title);
    // The same title appears in two English textbooks.
    if (key === "the last leaf")
      key += " " + (c.id.includes("kaveri") ? "kaveri" : "moments");
    const id = [c.grade, c.board, c.subject, key].join("|");
    const g = groups.get(id) || { title, number: c.chapter || 0, items: [] };
    g.number = g.number || c.chapter || 0;
    g.items.push(c);
    groups.set(id, g);
  }
  return [...groups.entries()]
    .map(([id, g]) => ({
      id,
      ...g,
      items: g.items.sort((a, b) => {
        const order = ["GRID Academic Edition", "GRID Revision Edition", "GRID Recall Edition"];
        const rank = (c: Chapter) => {
          const i = order.indexOf(variant(c));
          return i < 0 ? 99 : i;
        };
        return rank(a) - rank(b) || variant(a).localeCompare(variant(b));
      }),
    }))
    .sort(
      (a, b) =>
        (a.number || 999) - (b.number || 999) || a.title.localeCompare(b.title),
    );
}
export function variant(c: Chapter) {
  if (c.converted) return "Imported study guide";
  if (c.id.endsWith("-grid-academic")) return "GRID Academic Edition";
  if (c.id.endsWith("-grid-revision")) return "GRID Revision Edition";
  if (c.id.endsWith("-grid-recall")) return "GRID Recall Edition";
  if (c.id.includes("quick-revision")) return "GRID Revision Edition";
  if (c.id.includes("one-page-review")) return "GRID Recall Edition";
  if (c.id.includes("flashcards")) return "Flashcards";
  if (c.id.includes("exam-sheet")) return "Exam sheet";
  if (c.id.endsWith("-grid")) return "GRID print edition";
  if (c.id.includes("formulas-with-diagrams"))
    return "Formula sheet with diagrams";
  if (c.id.includes("formulas-only")) return "Formula sheet";
  if (c.kind === "Notes" && !c.id.includes("mindmap"))
    return "GRID Academic Edition";
  if (c.kind === "Revision") return "GRID Revision Edition";
  return c.kind || "Notes";
}
