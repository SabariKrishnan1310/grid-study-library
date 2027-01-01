import fs from "node:fs";

const file = process.argv[2] || "reports/academic-excellence/browser-matrix.jsonl";
const metadata = JSON.parse(fs.readFileSync(file + ".meta.json", "utf8"));
const rows = fs.readFileSync(file, "utf8").trim().split("\n").filter(Boolean).map(JSON.parse);
const key = (route, width, scheme) => JSON.stringify([route, width, scheme]);
const expected = new Set(metadata.routes.flatMap(route => metadata.widths.flatMap(width =>
  metadata.schemes.map(scheme => key(route, width, scheme)))));
const seen = new Set();
let duplicate = 0, unexpected = 0, failed = 0, axeMissing = 0;
for (const row of rows) {
  const id = key(row.route, row.width, row.scheme);
  if (seen.has(id)) duplicate++;
  seen.add(id);
  if (!expected.has(id)) unexpected++;
  if (row.errors?.length || row.accessibility?.length || row.overflow ||
      row.brokenImages?.length || row.mathErrors || row.brokenOutline?.length) failed++;
  if (metadata.axe && !Array.isArray(row.accessibility)) axeMissing++;
}
const missing = [...expected].filter(id => !seen.has(id)).length;
const summary = {
  fingerprint: metadata.fingerprint, routes: metadata.routes.length,
  widths: metadata.widths, schemes: metadata.schemes, axe: metadata.axe,
  expected: expected.size, observed: rows.length, missing, duplicate, unexpected,
  failed, axeMissing,
  scope: "Automated route, console, network, layout, math, image, outline and axe checks. Manual and assistive-technology review remain separate."
};
console.log(JSON.stringify(summary, null, 2));
if (missing || duplicate || unexpected || failed || axeMissing || !metadata.axe) process.exitCode = 1;
