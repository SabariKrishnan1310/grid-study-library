import test from "node:test";
import assert from "node:assert/strict";
import { samplePapers, paperQuestions } from "../lib/sample-papers.ts";

test("curated papers have unique, valid questions and matching sections", () => {
  assert.equal(
    new Set(samplePapers.map((p) => p.id)).size,
    samplePapers.length,
  );
  for (const paper of samplePapers) {
    const items = paperQuestions(paper);
    assert.ok(paper.minutes > 0 && paper.instructions && items.length);
    assert.equal(new Set(items.map((q) => q.id)).size, items.length);
    assert.ok(
      paper.sections[0].questionIds.every(
        (id) => items.find((q) => q.id === id)?.type === "MCQ",
      ),
    );
    assert.ok(
      paper.sections[1].questionIds.every(
        (id) => items.find((q) => q.id === id)?.type === "Fill in the blank",
      ),
    );
  }
});
