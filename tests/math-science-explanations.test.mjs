import test from "node:test";
import assert from "node:assert/strict";
import { scienceQuestions } from "../lib/science-questions.ts";
import { mathsQuestions } from "../lib/maths-questions.ts";
import { readFileSync } from "node:fs";

test("generated MCQ explanations match their independently authored source", () => {
  for (const [subject, questions] of [["science", scienceQuestions], ["maths", mathsQuestions]]) {
    const explanations = JSON.parse(readFileSync("scripts/content/" + subject + "-mcq-explanations.json", "utf8"));
    const mcqs = questions.filter(q => q.type === "MCQ");
    assert.equal(mcqs.length, Object.keys(explanations).length);
    for (const q of mcqs) {
      const slug = q.id.replace("grid-" + subject + "-", "").replace(/-mcq$/, "");
      assert.equal(q.explanation, explanations[slug], q.id);
      assert.equal(q.options.filter(o => o === q.answer).length, 1, q.id);
      assert.ok(q.explanation.length > 25, q.id);
    }
  }
});
test("explanations address the actual cell and concentration questions", () => {
  assert.match(scienceQuestions.find(q => q.id === "grid-science-cell-mcq").explanation, /membrane/i);
  assert.match(scienceQuestions.find(q => q.id === "grid-science-mixtures-mcq").explanation, /5\/200.*2\.5%/i);
});
