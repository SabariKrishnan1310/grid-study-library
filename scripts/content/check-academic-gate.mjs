import fs from "node:fs";
import { createHash } from "node:crypto";
import { dimensions } from "./academic-dimensions.mjs";

// This is deliberately a separate release gate. An ordinary site build can
// succeed while academic verification is still in progress.
const file = process.argv[2] || "reports/academic-excellence/inventory.jsonl";
const rows = fs.readFileSync(file, "utf8").trim().split("\n").filter(Boolean).map(JSON.parse);
const hash = bytes => createHash("sha256").update(bytes).digest("hex");
const failures = [];
for (const row of rows) {
  const reasons = [];
  if (!fs.existsSync(row.sourceFile) || hash(fs.readFileSync(row.sourceFile)) !== row.contentHash)
    reasons.push("Source changed or missing");
  for (const name of dimensions) {
    const dimension = row.dimensions?.[name];
    if (dimension?.status === "not-applicable" && dimension.reason?.trim()) continue;
    if (dimension?.status !== "verified" || dimension.score !== 100 ||
        !Array.isArray(dimension.evidence) || !dimension.evidence.length ||
        !dimension.evidence.every(e => typeof e === "string" && e.trim()))
      reasons.push(name + " lacks verified 100-point evidence");
  }
  if (row.overallScore !== 100) reasons.push("Overall score is not verified at 100");
  if (row.independentReview !== "verified" || !row.independentReviewEvidence?.trim())
    reasons.push("Independent review pending");
  if (row.criticalIssues?.length) reasons.push("Critical issues remain");
  if (reasons.length) failures.push({ resourceId: row.resourceId, reasons });
}
const report = { resources: rows.length, passed: rows.length - failures.length,
  failed: failures.length, failures };
if (process.env.GRID_GATE_REPORT) fs.writeFileSync(process.env.GRID_GATE_REPORT, JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify({ resources: report.resources, passed: report.passed, failed: report.failed }, null, 2));
if (!rows.length || failures.length) process.exitCode = 1;
