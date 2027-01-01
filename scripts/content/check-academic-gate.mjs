import fs from "node:fs";
import { createHash } from "node:crypto";
import { dimensions } from "./academic-dimensions.mjs";
import { validEvidenceReference } from "./evidence-reference.mjs";
import { claimCoverage } from "./claim-coverage.mjs";

// This is deliberately a separate release gate. An ordinary site build can
// succeed while academic verification is still in progress.
const file = process.argv[2] || "reports/academic-excellence/inventory.jsonl";
const rows = fs.readFileSync(file, "utf8").trim().split("\n").filter(Boolean).map(JSON.parse);
const hash = bytes => createHash("sha256").update(bytes).digest("hex");
const failures = [];
const claimReviews = JSON.parse(fs.readFileSync("docs/qa/academic-excellence/claim-reviews.json", "utf8"));
const expectedFiles = fs.readdirSync("content/chapters").filter(f => f.endsWith(".md"))
  .map(f => "content/chapters/" + f);
const actualFiles = new Set(rows.map(r => r.sourceFile));
const ids = new Set(rows.map(r => r.resourceId));
const inventoryErrors = [
  ...expectedFiles.filter(f => !actualFiles.has(f)).map(f => "Missing resource: " + f),
  ...[...actualFiles].filter(f => !expectedFiles.includes(f)).map(f => "Unexpected resource: " + f),
];
if (actualFiles.size !== rows.length || ids.size !== rows.length)
  inventoryErrors.push("Duplicate source file or resource ID");
for (const row of rows) {
  const reasons = [];
  if (!fs.existsSync(row.sourceFile) || hash(fs.readFileSync(row.sourceFile)) !== row.contentHash)
    reasons.push("Source changed or missing");
  else if (!claimCoverage(row.resourceId, fs.readFileSync(row.sourceFile, "utf8"), claimReviews).complete)
    reasons.push("Claim-level review incomplete");
  for (const name of dimensions) {
    const dimension = row.dimensions?.[name];
    if (dimension?.status === "not-applicable" && dimension.reason?.trim()) continue;
    if (dimension?.status !== "verified" || dimension.score !== 100 ||
        !Array.isArray(dimension.evidence) || !dimension.evidence.length ||
        !dimension.evidence.every(e => validEvidenceReference(e)))
      reasons.push(name + " lacks verified 100-point evidence");
  }
  if (row.overallScore !== 100) reasons.push("Overall score is not verified at 100");
  if (row.independentReview !== "verified" || !validEvidenceReference(row.independentReviewEvidence))
    reasons.push("Independent review pending");
  if (row.criticalIssues?.length) reasons.push("Critical issues remain");
  if (reasons.length) failures.push({ resourceId: row.resourceId, reasons });
}
const report = { inventoryErrors, resources: rows.length, passed: rows.length - failures.length,
  failed: failures.length, failures };
if (process.env.GRID_GATE_REPORT) fs.writeFileSync(process.env.GRID_GATE_REPORT, JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify({ resources: report.resources, passed: report.passed, failed: report.failed, inventoryErrors: inventoryErrors.length }, null, 2));
if (!rows.length || failures.length || inventoryErrors.length) process.exitCode = 1;
