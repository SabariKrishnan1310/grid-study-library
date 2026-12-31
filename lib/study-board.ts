export const stages = ["To study", "In progress", "To revise", "Completed"] as const;
export type Stage = (typeof stages)[number];
export type BoardCard = {
  id: string;
  title: string;
  subject: string;
  chapterId: string;
  stage: Stage;
  due: string;
  notes: string;
};
export const boardKey = "grid-personal-board-v1";
export function parseBoard(raw: unknown): BoardCard[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  return raw.slice(0, 500).flatMap((v) => {
    if (!v || typeof v !== "object" || typeof v.id !== "string" ||
      !/^[a-zA-Z0-9_-]{1,100}$/.test(v.id) || seen.has(v.id) ||
      typeof v.title !== "string" || !v.title.trim() ||
      !stages.includes(v.stage)) return [];
    seen.add(v.id);
    return [{
      id: v.id, title: v.title.trim().slice(0, 160),
      subject: typeof v.subject === "string" ? v.subject.slice(0, 80) : "General",
      chapterId: typeof v.chapterId === "string" && /^[a-z0-9-]{1,200}$/.test(v.chapterId) ? v.chapterId : "",
      stage: v.stage as Stage,
      due: typeof v.due === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v.due) ? v.due : "",
      notes: typeof v.notes === "string" ? v.notes.slice(0, 2000) : "",
    }];
  });
}
export function moveCard(cards: BoardCard[], id: string, stage: Stage, before?: string) {
  const card = cards.find(c => c.id === id);
  if (!card || !stages.includes(stage) || before === id) return cards;
  const rest = cards.filter(c => c.id !== id);
  const index = before ? rest.findIndex(c => c.id === before && c.stage === stage) : -1;
  rest.splice(index < 0 ? rest.length : index, 0, { ...card, stage });
  return rest;
}
