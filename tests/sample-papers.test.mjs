import test from "node:test";
import assert from "node:assert/strict";
import {
  samplePapers,
  paperQuestions,
  paperMarks,
  questionMarks,
} from "../lib/sample-papers.ts";

test("curated papers have unique, valid questions, section types and mark totals", () => {
  assert.equal(
    new Set(samplePapers.map((p) => p.id)).size,
    samplePapers.length,
  );
  for (const paper of samplePapers) {
    const items = paperQuestions(paper);
    assert.ok(paper.minutes > 0 && paper.instructions && items.length);
    assert.equal(new Set(items.map((q) => q.id)).size, items.length);
    assert.equal(
      paperMarks(paper),
      items.reduce((n, q) => n + questionMarks(q), 0),
    );
    for (const section of paper.sections) {
      const expected = section.title.includes("Multiple choice")
        ? "MCQ"
        : section.title.includes("Written responses")
          ? "Written response"
          : "Fill in the blank";
      for (const id of section.questionIds) {
        const question = items.find((q) => q.id === id);
        assert.equal(question?.type, expected, paper.id + " " + id);
        if (expected === "Written response")
          assert.ok(question.criteria.length);
      }
    }
  }
});
