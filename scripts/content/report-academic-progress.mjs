import fs from "node:fs";
import { dimensions } from "./academic-dimensions.mjs";

const dir = "reports/academic-excellence/";
const readLines = name => fs.readFileSync(dir + name, "utf8").trim().split("\n").filter(Boolean).map(JSON.parse);
const rows = readLines("inventory.jsonl");
const questions = readLines("question-review-coverage.jsonl");
const exports = readLines("export-checks.jsonl");
const diagrams = readLines("diagram-resources.jsonl");
const group = (list, key) => Object.fromEntries([...new Set(list.map(r => r[key] || "Uncategorised"))]
  .sort().map(value => [value, list.filter(r => (r[key] || "Uncategorised") === value).length]));
const questionByChapter = new Map();
for (const q of questions) {
  const list = questionByChapter.get(q.chapter) || [];
  list.push(q); questionByChapter.set(q.chapter, list);
}
const exportById = new Map(exports.map(r => [r.id, r]));
const diagramById = new Map(diagrams.map(r => [r.file.replace(/^content\/chapters\//, "").replace(/\.md$/, ""), r]));
const coverage = rows.map(r => ({
  resourceId: r.resourceId, subject: r.subject, chapterGroup: r.chapterGroup,
  edition: r.edition, contentHash: r.contentHash, sourceReview: r.reviewStatus,
  reviewFiles: r.reviewerEvidence.map(e => e.file),
  verifiedDimensions: dimensions.filter(d => r.dimensions[d]?.status === "verified"),
  partialDimensions: dimensions.filter(d => r.dimensions[d]?.status === "partial"),
  inapplicableDimensions: dimensions.filter(d => r.dimensions[d]?.status === "not-applicable"),
  pendingDimensions: dimensions.filter(d => r.dimensions[d]?.status === "unverified"),
  questions: (questionByChapter.get(r.resourceId) || []).map(q => ({ id: q.id, status: q.reviewStatus })),
  exportCheck: exportById.has(r.resourceId) ? "recorded; check build provenance" : "missing",
  diagramCheck: diagramById.has(r.resourceId) ? "structural record; accuracy requires review" : "missing",
  overallScore: r.overallScore, independentReview: r.independentReview,
}));
fs.writeFileSync(dir + "coverage-matrix.jsonl", coverage.map(r => JSON.stringify(r)).join("\n") + "\n");
const report = {
  resources: rows.length, chapterGroups: new Set(rows.map(r => r.chapterGroup)).size,
  subjects: group(rows, "subject"), editions: group(rows, "edition"),
  sourceReview: group(rows, "reviewStatus"),
  questions: { total: questions.length, byReviewStatus: group(questions, "reviewStatus") },
  dimensions: Object.fromEntries(dimensions.map(d => [d, {
    verified: rows.filter(r => r.dimensions[d]?.status === "verified").length,
    partial: rows.filter(r => r.dimensions[d]?.status === "partial").length,
    notApplicable: rows.filter(r => r.dimensions[d]?.status === "not-applicable").length,
    pending: rows.filter(r => r.dimensions[d]?.status === "unverified").length,
  }])),
  verified100: rows.filter(r => r.overallScore === 100).length,
  independentReviewPending: rows.filter(r => r.independentReview !== "verified").length,
  caveat: "A scoped source comparison, structural check, or historical build result does not certify a resource.",
};
fs.writeFileSync(dir + "progress-summary.json", JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify({ resources: report.resources, chapterGroups: report.chapterGroups,
  questions: report.questions.total, verified100: report.verified100 }, null, 2));
