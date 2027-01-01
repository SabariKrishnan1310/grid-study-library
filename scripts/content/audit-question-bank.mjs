import fs from "node:fs";
import { createHash } from "node:crypto";
import { questions } from "../../lib/practice-data.ts";
import { samplePapers } from "../../lib/sample-papers.ts";

const root = "reports/academic-excellence";
fs.mkdirSync(root, { recursive: true });
const catalog = new Set(JSON.parse(fs.readFileSync("generated/catalog.json", "utf8")).map(c => c.id));
const normal = s => String(s).normalize("NFKC").trim().toLocaleLowerCase().replace(/\s+/g, " ");
const hash = s => createHash("sha256").update(s).digest("hex");
const prompts = new Map();
for (const q of questions) {
  const key = normal(q.prompt);
  prompts.set(key, [...(prompts.get(key) || []), q.id]);
}
const ids = new Set(), errors = [];
const rows = questions.map(q => {
  const issues = [], reviewFlags = [];
  if (ids.has(q.id)) issues.push("Duplicate ID");
  ids.add(q.id);
  if (!catalog.has(q.chapter)) issues.push("Missing chapter");
  if (!q.prompt?.trim() || !q.answer?.trim() || !q.explanation?.trim()) issues.push("Missing prompt, answer or explanation");
  if (q.type === "MCQ" && (q.options.length < 2 || new Set(q.options.map(normal)).size !== q.options.length ||
      q.options.filter(o => normal(o) === normal(q.answer)).length !== 1)) issues.push("Invalid MCQ options or answer");
  if (q.type === "Written response" && !q.criteria?.length) reviewFlags.push("Missing explicit marking criteria");
  if (q.criteria?.some(c => /connect the explanation to the concept asked/i.test(c)))
    reviewFlags.push("Generic marking criterion requires subject-specific review");
  const same = prompts.get(normal(q.prompt)).filter(id => id !== q.id);
  if (same.length) reviewFlags.push("Identical prompt also used by " + same.join(", "));
  for (const issue of issues) errors.push({ id: q.id, issue });
  return { id: q.id, chapter: q.chapter, type: q.type, hash: hash(JSON.stringify(q)),
    structural: issues.length ? "failed" : "passed", issues, reviewFlags,
    academicAnswerReview: "unverified", score: null };
});
const papers = samplePapers.map(p => {
  const items = p.sections.flatMap(s => s.questionIds);
  const missing = items.filter(id => !ids.has(id));
  const duplicates = [...new Set(items.filter((id,i) => items.indexOf(id) !== i))];
  if (missing.length || duplicates.length) errors.push({ id: p.id, issue: "Invalid paper references" });
  return { id: p.id, questions: items.length, missing, duplicates,
    calculatedMarks: items.reduce((n,id) => {
      const q = questions.find(q => q.id === id);
      return n + (q ? q.type === "Written response" ? q.criteria?.length || 1 : 1 : 0);
    }, 0), academicReview: "unverified" };
});
fs.writeFileSync(root + "/question-checks.jsonl", rows.map(r => JSON.stringify(r)).join("\n") + "\n");
const summary = { questions: rows.length, papers, structuralErrors: errors,
  flaggedForReview: rows.filter(r => r.reviewFlags.length).length,
  scope: "Structural checks only. Answers, distractors and explanations require independent academic review." };
fs.writeFileSync(root + "/question-summary.json", JSON.stringify(summary, null, 2) + "\n");
console.log(JSON.stringify(summary, null, 2));
if (errors.length) process.exitCode = 1;
