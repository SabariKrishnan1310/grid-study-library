import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { questions } from "../lib/practice-data.ts";
const chapters = new Set(
  JSON.parse(
    readFileSync(new URL("../generated/catalog.json", import.meta.url)),
  ).map((c) => c.id),
);
test("practice questions link to existing chapters and have valid answers", () => {
  assert.equal(new Set(questions.map((q) => q.id)).size, questions.length);
  for (const q of questions) {
    assert.ok(chapters.has(q.chapter), q.id + " missing chapter");
    assert.ok(q.answer && q.explanation, q.id);
    if (q.type === "MCQ") {
      assert.equal(new Set(q.options).size, q.options.length);
      assert.ok(q.options.includes(q.answer), q.id + " missing answer");
    }
    if (q.type === "Written response")
      assert.ok(q.criteria?.length >= 2, q.id + " missing self-check criteria");
  }
});
