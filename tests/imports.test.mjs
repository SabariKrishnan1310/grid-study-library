import test from "node:test";
import assert from "node:assert/strict";
import { normalizeImportedMarkdown } from "../scripts/markdown.mjs";

test("legacy grade headers are removed regardless of case", () => {
  for (const header of [
    "GRADE 9 · SCIENCE · MIXTURES AND SEPARATION",
    "Grade 9 · Science · Notes",
    "CLASS IX · SCIENCE · BIOLOGY",
  ]) {
    assert.equal(normalizeImportedMarkdown(header + "\n\n# Title"), "# Title");
  }
});

test("imported labels regain their missing word boundary", () => {
  assert.equal(
    normalizeImportedMarkdown("**LEARNING ROUTE**Sort the mixture."),
    "**LEARNING ROUTE** Sort the mixture.",
  );
  assert.equal(
    normalizeImportedMarkdown("Opening sceneAutumn rain"),
    "Opening scene · Autumn rain",
  );
});
