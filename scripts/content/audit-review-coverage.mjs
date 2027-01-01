import fs from "node:fs";
import { createHash } from "node:crypto";
import { questions } from "../../lib/practice-data.ts";
import { samplePapers, paperMarks, questionMarks } from "../../lib/sample-papers.ts";

const files = [
  "reports/academic-excellence/math-science-question-review.jsonl",
  "reports/academic-excellence/language-question-review.jsonl",
  "reports/academic-excellence/art-question-review.jsonl",
  "docs/qa/academic-excellence/social-ai-question-review.json",
];
const read = file => file.endsWith(".jsonl")
  ? fs.readFileSync(file, "utf8").trim().split("\n").filter(Boolean).map(JSON.parse)
  : JSON.parse(fs.readFileSync(file, "utf8"));
const reviews = new Map();
for (const file of files) for (const row of read(file)) {
  if (reviews.has(row.id)) throw Error("Duplicate review: " + row.id);
  reviews.set(row.id, { ...row, file });
}
const hash = q => createHash("sha256").update(JSON.stringify(q)).digest("hex");
const records = questions.map(q => {
  const review = reviews.get(q.id);
  const status = !review ? "missing" : (review.hash || review.sha256) === hash(q) ? "current" : "stale";
  return { id: q.id, chapter: q.chapter, type: q.type, hash: hash(q),
    reviewStatus: status, evidence: review?.file || null,
    flashcardEligible: true, score: null };
});
const byId = new Map(questions.map(q => [q.id, q]));
const papers = samplePapers.map(p => ({
  id: p.id, minutes: p.minutes, marks: paperMarks(p), academicReview: "partial",
  sections: p.sections.map(s => ({ title: s.title, questions: s.questionIds.map(id => {
    const q = byId.get(id);
    return { id, type: q?.type || null, marks: q ? questionMarks(q) : null,
      reviewStatus: records.find(r => r.id === id)?.reviewStatus || "missing" };
  }) }))
}));
const out = "reports/academic-excellence/";
fs.writeFileSync(out + "question-review-coverage.jsonl", records.map(r => JSON.stringify(r)).join("\n") + "\n");
fs.writeFileSync(out + "paper-review-coverage.json", JSON.stringify(papers, null, 2) + "\n");
const incomplete = records.filter(r => r.reviewStatus !== "current");
console.log(JSON.stringify({ questions: records.length, current: records.length - incomplete.length,
  incomplete: incomplete.map(r => r.id), papers: papers.length }, null, 2));
if (incomplete.length) process.exitCode = 1;
