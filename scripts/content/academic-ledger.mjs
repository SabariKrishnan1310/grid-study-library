import fs from "node:fs";
import { dimensions } from "./academic-dimensions.mjs";
import { validEvidenceReference } from "./evidence-reference.mjs";
import { claimCoverage } from "./claim-coverage.mjs";
import path from "node:path";
import { createHash } from "node:crypto";
import matter from "gray-matter";
import { chapterGroups, variant } from "../../lib/groups.ts";
import { questions } from "../../lib/practice-data.ts";
import { samplePapers } from "../../lib/sample-papers.ts";

const root = "reports/academic-excellence";
fs.mkdirSync(root, { recursive: true });
const hash = text => createHash("sha256").update(text).digest("hex");
const files = fs.readdirSync("content/chapters").filter(f => f.endsWith(".md")).sort();
const manifests = fs.readdirSync("content/editions", { withFileTypes: true })
  .filter(d => d.isDirectory()).map(d => {
    const file = "content/editions/" + d.name + "/manifest.json";
    return { file, ...JSON.parse(fs.readFileSync(file, "utf8")) };
  }).sort((a,b) => b.id.length-a.id.length);
// Reviewer records are accepted only for the exact source version reviewed.
const reviewDir = "docs/qa/academic-excellence";
const reviews = new Map();
const claimReviews = JSON.parse(fs.readFileSync(path.join(reviewDir, "claim-reviews.json"), "utf8"));
const scorecardFile = path.join(reviewDir, "verified-scorecards.json");
const scorecards = new Map((fs.existsSync(scorecardFile)
  ? JSON.parse(fs.readFileSync(scorecardFile, "utf8")) : []).map(r => [r.resourceId, r]));
if (fs.existsSync(reviewDir)) for (const file of fs.readdirSync(reviewDir).filter(f => f.endsWith("-ledger.json"))) {
  for (const review of JSON.parse(fs.readFileSync(path.join(reviewDir, file), "utf8"))) {
    const entries = reviews.get(review.resourceId) || [];
    entries.push({ file: path.join(reviewDir, file), ...review });
    reviews.set(review.resourceId, entries);
  }
}
const catalog = files.map(file => {
  const sourceFile = "content/chapters/" + file;
  const raw = fs.readFileSync(sourceFile, "utf8");
  const { data, content } = matter(raw);
  if (!data.id) throw Error("Missing id: " + sourceFile);
  const manifest = manifests.find(m => data.id === m.id || data.id.startsWith(m.id + "-grid-"));
  return { ...data, sourceFile, contentHash: hash(raw), content, manifest,
    edition: variant(data), route: "/chapter/" + data.id + "/" };
});
const ids = new Set(catalog.map(c => c.id));
if (ids.size !== catalog.length) throw Error("Duplicate resource IDs");
const groups = chapterGroups(catalog);
const groupById = new Map(groups.flatMap(g => g.items.map(c => [c.id, g.id])));
const records = catalog.map(c => {
  const sourceReferences = c.manifest?.sources || [];
  const reviewerRecords = reviews.get(c.id) || [];
  const currentReviews = reviewerRecords.filter(r => r.sha256 === c.contentHash);
  const staleReviews = reviewerRecords.filter(r => r.sha256 !== c.contentHash).map(r => r.file);
  const partial = currentReviews.some(r => ["partial", "partial-source-review"].includes(r.academicStatus || r.academicReview));
  const referencedQuestions = questions.filter(q => q.chapter === c.id).map(q => q.id);
  const hasMath = /\$|\\\(|\\\[/.test(c.content);
  const hasImages = /!\[|<img\b|<svg\b/i.test(c.content);
  const candidate = scorecards.get(c.id);
  const card = candidate?.sha256 === c.contentHash ? candidate : null;
  const reviewedDimensions = Object.fromEntries(dimensions.map(d => {
    const entry = card?.dimensions?.[d];
    const verified = entry?.status === "verified" && entry.score === 100 &&
      Array.isArray(entry.evidence) && entry.evidence.length > 0 &&
      entry.evidence.every(e => validEvidenceReference(e));
    const inapplicable = entry?.status === "not-applicable" && entry.reason?.trim();
    const partial = entry?.status === "partial" && Array.isArray(entry.evidence) &&
      entry.evidence.length > 0 && entry.evidence.every(e => validEvidenceReference(e));
    if (verified || inapplicable || partial) return [d, entry];
    if (d === "sourceVerification" && currentReviews.length) {
      return [d, { status: "partial", score: null, evidence: currentReviews.map(r => r.file) }];
    }
    return [d, { status: "unverified", score: null, evidence: [] }];
  }));
  const completeCard = !!card && Object.values(reviewedDimensions).every(d =>
    d.status === "verified" || d.status === "not-applicable") &&
    card.independentReview?.status === "verified" && validEvidenceReference(card.independentReview.evidence) &&
    Array.isArray(card.criticalIssues) && card.criticalIssues.length === 0 &&
    claimCoverage(c.id, fs.readFileSync(c.sourceFile, "utf8"), claimReviews).complete;
  return {
    resourceId: c.id, title: c.title, subject: c.subject, grade: c.grade, board: c.board,
    chapter: c.chapter || null, chapterGroup: groupById.get(c.id), edition: c.edition,
    sourceFile: c.sourceFile, route: c.route, contentHash: c.contentHash,
    manifest: c.manifest?.file || null,
    declaredSources: sourceReferences, linkedQuestions: referencedQuestions,
    hasMath, hasImages,
    dimensions: reviewedDimensions,
    reviewStatus: partial ? "partial-source-review" : "needs-review",
    reviewerEvidence: currentReviews.map(r => ({ file: r.file,
      status: r.academicStatus || r.academicReview || "unverified",
      evidence: r.sourceEvidence || r.evidence || r.sourceReview || null,
      sourceCandidates: r.sourceCandidates || [] })),
    staleReviews, overallScore: completeCard ? 100 : null,
    criticalIssues: card?.criticalIssues || [], corrections: card?.corrections || [],
    independentReview: completeCard ? "verified" : "pending",
    independentReviewEvidence: completeCard ? card.independentReview.evidence : null,
    remainingUncertainty: completeCard ? [] : ["Source and claim-level review pending"]
  };
});
const subjectCounts = {}, editionCounts = {};
for (const r of records) {
  subjectCounts[r.subject] = (subjectCounts[r.subject] || 0) + 1;
  editionCounts[r.edition] = (editionCounts[r.edition] || 0) + 1;
}
const summary = { resources: records.length, chapterGroups: groups.length,
  subjects: subjectCounts, editions: editionCounts, questions: questions.length,
  samplePapers: samplePapers.length, grammarQuestions: questions.filter(q => q.grammar).length,
  partialSourceReviews: records.filter(r => r.reviewStatus === "partial-source-review").length,
  staleReviewRecords: records.filter(r => r.staleReviews.length).length,
  verified100: records.filter(r => r.overallScore === 100).length,
  note: "Declared sources are unverified until reviewed. Scorecards require version-matched evidence." };
fs.writeFileSync(root + "/inventory.jsonl", records.map(r => JSON.stringify(r)).join("\n") + "\n");
const sources = new Map();
function register(source, resourceId, status, scope = null) {
  const key = source.url || JSON.stringify(source);
  const item = sources.get(key) || { source, uses: [] };
  if (!item.uses.some(u => u.resourceId === resourceId && u.status === status))
    item.uses.push({ resourceId, status, scope });
  sources.set(key, item);
}
for (const r of records) {
  for (const source of r.declaredSources)
    register(source, r.resourceId, "declared", source.scope || null);
  for (const review of r.reviewerEvidence) {
    const evidence = review.evidence;
    const entries = Array.isArray(evidence) ? evidence : [];
    for (const entry of entries) {
      const url = typeof entry === "string" ? entry : entry?.url;
      if (url && /^https:\/\//.test(url))
        register({ url, reference: entry.reference || url }, r.resourceId,
          "partial-review", entry.scope || null);
    }
    for (const url of review.sourceCandidates || []) if (/^https:\/\//.test(url))
      register({ url, reference: url }, r.resourceId, "review-reference",
        typeof evidence === "string" ? evidence : null);
  }
}
fs.writeFileSync(root + "/source-register.jsonl", [...sources.values()].map(x => JSON.stringify(x)).join("\n") + "\n");
fs.writeFileSync(root + "/baseline.json", JSON.stringify(summary, null, 2) + "\n");
console.log(JSON.stringify(summary, null, 2));
