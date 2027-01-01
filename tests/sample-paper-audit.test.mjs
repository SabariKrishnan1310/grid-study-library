import test from "node:test";
import assert from "node:assert/strict";
import { samplePapers, paperQuestions, paperMarks, questionMarks } from "../lib/sample-papers.ts";

const plans = {
  "preparatory-science": [29, ["Science"]],
  "annual-advanced-mathematics": [17, ["Mathematics"]],
  "annual-english": [25, ["English"]],
  "annual-ai": [13, ["Artificial Intelligence"]],
  "annual-social-science": [21, ["History", "Geography", "Civics", "Economics"]],
  "science-foundations": [15, ["Science"]],
  "mathematics-foundations": [10, ["Mathematics"]],
  "english-grammar": [15, ["English"]],
};

test("curated papers retain intended marks and subject coverage", () => {
  assert.equal(samplePapers.length, Object.keys(plans).length);
  for (const paper of samplePapers) {
    const [marks, subjects] = plans[paper.id];
    const items = paperQuestions(paper);
    assert.equal(paperMarks(paper), marks, paper.id);
    assert.deepEqual([...new Set(items.map(q => q.subject))].sort(), [...subjects].sort(), paper.id);
    assert.equal(new Set(items.map(q => q.prompt)).size, items.length, paper.id);
    for (const q of items) {
      assert.ok(q.answer.trim() && q.explanation.trim(), q.id);
      assert.ok(questionMarks(q) > 0, q.id);
      if (q.type === "MCQ") {
        assert.equal(new Set(q.options).size, q.options.length, q.id);
        assert.equal(q.options.filter(o => o === q.answer).length, 1, q.id);
      } else {
        assert.equal(q.options.length, 0, q.id);
      }
      if (q.type === "Written response") {
        assert.ok(q.criteria?.length, q.id);
        assert.equal(new Set(q.criteria).size, q.criteria.length, q.id);
      }
    }
  }
});
