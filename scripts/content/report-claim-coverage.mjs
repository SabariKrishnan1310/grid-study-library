import fs from "node:fs";
import { claimCoverage } from "./claim-coverage.mjs";
const inventory = fs.readFileSync("reports/academic-excellence/inventory.jsonl", "utf8")
  .trim().split("\n").map(JSON.parse);
const reviews = JSON.parse(fs.readFileSync("docs/qa/academic-excellence/claim-reviews.json", "utf8"));
const rows = inventory.map(r => ({ resourceId: r.resourceId,
  ...claimCoverage(r.resourceId, fs.readFileSync(r.sourceFile, "utf8"), reviews) }));
fs.writeFileSync("reports/academic-excellence/claim-coverage.jsonl",
  rows.map(r => JSON.stringify(r)).join("\n") + "\n");
console.log(JSON.stringify({ resources: rows.length, units: rows.reduce((n,r) => n+r.units, 0),
  verifiedUnits: rows.reduce((n,r) => n+r.verified, 0), complete: rows.filter(r => r.complete).length }, null, 2));
