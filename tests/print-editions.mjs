import assert from "node:assert/strict";
import fs from "node:fs";
import { spawnSync } from "node:child_process";
import { PDFDocument } from "pdf-lib";

const catalog = JSON.parse(fs.readFileSync("generated/catalog.json", "utf8"));
let originals = 0;
const results = [];
for (const chapter of catalog) {
  const archive = chapter.archive?.replace(/\.html$/i, ".pdf");
  const original = archive && "public/archive/" + archive;
  const file = "public/downloads/" + chapter.id + ".pdf";
  const bytes = fs.readFileSync(file);
  if (chapter.pdfOnly && original && fs.existsSync(original) && fs.statSync(original).size > 0) {
    assert.ok(
      bytes.equals(fs.readFileSync(original)),
      chapter.id + " original changed",
    );
    originals++;
  }
  const disclosures = [
    ...chapter.html.matchAll(/<summary\b[^>]*>[\s\S]*?<\/summary>/gi),
  ].filter(([summary]) => /answer/i.test(summary)).length;
  if (!disclosures) continue;
  const pdf = await PDFDocument.load(bytes);
  assert.ok(pdf.getPageCount() > 1, chapter.id + " contains only one page");
  const extracted = spawnSync("pdftotext", [file, "-"], {
    encoding: "utf8",
    maxBuffer: 20_000_000,
  });
  if (!extracted.error) {
    assert.equal(extracted.status, 0, extracted.stderr);
    const answers = (extracted.stdout.match(/^\s*Answer\s*$/gm) || []).length;
    assert.ok(
      answers >= disclosures,
      chapter.id + " is missing printed answers",
    );
  }
  results.push({
    id: chapter.id,
    disclosures,
    pages: pdf.getPageCount(),
    textChecked: !extracted.error,
  });
}
fs.writeFileSync(
  "reports/print-qa.json",
  JSON.stringify({ originals, results }, null, 2),
);
console.log(
  "Original PDFs verified:",
  originals,
  "Complete practice editions:",
  results,
);
