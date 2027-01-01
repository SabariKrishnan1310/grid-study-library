import test from "node:test";
import assert from "node:assert/strict";
import { questions } from "../lib/practice-data.ts";
import { nextFlashcardIndex } from "../lib/flashcard-scheduling.ts";

test("every generated card has a prompt, answer and explanation", () => {
  assert.ok(questions.length > 0);
  assert.equal(new Set(questions.map((q) => q.id)).size, questions.length);
  for (const q of questions) {
    assert.ok(q.prompt.trim() && q.answer.trim() && q.explanation.trim(), q.id);
    if (q.type === "MCQ") {
      assert.ok(q.options.length >= 2, q.id);
      assert.equal(new Set(q.options).size, q.options.length, q.id);
      assert.equal(q.options.filter((o) => o === q.answer).length, 1, q.id);
    }
    if (q.type === "Written response") assert.ok(q.criteria?.length, q.id);
  }
});

test("due queue advances on Again and retains the successor after scheduling", () => {
  assert.equal(nextFlashcardIndex(0, 3, true, 0), 1);
  assert.equal(nextFlashcardIndex(1, 3, true, 3), 1);
  assert.equal(nextFlashcardIndex(2, 3, true, 7), 0);
  assert.equal(nextFlashcardIndex(0, 1, true, 1), 0);
  assert.equal(nextFlashcardIndex(2, 3, false, 1), 0);
});
