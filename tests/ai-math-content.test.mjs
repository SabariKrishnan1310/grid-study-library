import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { aiQuestions } from "../lib/ai-questions.ts";

const mean = a => a.reduce((s, v) => s + v, 0) / a.length;
const median = a => {
  const s = [...a].sort((x, y) => x - y), n = s.length;
  return (s[Math.floor((n - 1) / 2)] + s[Math.floor(n / 2)]) / 2;
};
test("AI mathematics travel and library examples", () => {
  for (const [values, average, middle, range] of [
    [[5,10,10,15,20],12,10,15], [[5,10,10,15,70],22,10,65],
    [[2,4,4,6,9],5,4,7], [[2,4,4,6,19],7,4,17],
    [[2,4,8,10],6,6,8], [[2,4,6,8],5,5,6],
  ]) {
    assert.equal(mean(values), average);
    assert.equal(median(values), middle);
    assert.equal(Math.max(...values) - Math.min(...values), range);
  }
});
test("AI mathematics linear system and probability examples", () => {
  assert.equal(4 + 2, 6);
  assert.equal(10 * 4 + 2 * 2, 44);
  assert.equal(2 / 4, 1 / 2);
  assert.equal(3 / 8 + 5 / 8, 1);
  assert.equal(18 / 30, 0.6);
});
test("AI mathematics question keys and edition sources stay consistent", () => {
  const mcq = aiQuestions.find(q => q.id === "grid-ai-math-mcq");
  const written = aiQuestions.find(q => q.id === "grid-ai-math-written");
  assert.equal(mcq.answer, "1/2");
  assert.equal(new Set(mcq.options).size, 4);
  assert.ok(mcq.options.includes(mcq.answer));
  assert.match(written.answer, /110\/5 = 22/);
  for (const tier of ["academic","revision","recall"]) {
    const source = fs.readFileSync("content/editions/grade-9-ai-math-reviewed/" + tier + ".md", "utf8").trim();
    const chapter = fs.readFileSync("content/chapters/grade-9-ai-math-reviewed-grid-" + tier + ".md", "utf8");
    assert.ok(chapter.includes(source));
    const study = fs.readFileSync("content/chapters/grade-9-math-ai-study-grid-" + tier + ".md", "utf8");
    assert.match(study, /media\/grid-ai-math-study\.svg/);
  }
});
