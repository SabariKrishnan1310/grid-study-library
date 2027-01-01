import test from "node:test";
import assert from "node:assert/strict";
import { kannadaQuestions } from "../lib/kannada-questions.ts";
import { languageQuestions } from "../lib/language-questions.ts";
import { grammarQuestions } from "../lib/grammar-questions.ts";
import { readFileSync } from "node:fs";

test("Kannada MCQ feedback addresses its own answer", () => {
  const expected = JSON.parse(readFileSync("scripts/content/kannada-lessons.json","utf8"));
  for (const [slug] of expected) {
    const mcq = kannadaQuestions.find(q => q.id === "grid-kannada-" + slug + "-mcq");
    const written = kannadaQuestions.find(q => q.id === "grid-kannada-" + slug + "-written");
    assert.ok(mcq && written);
    assert.notEqual(mcq.explanation, written.answer, slug + " reused unrelated written answer");
  }
});
test("language written responses have specific self-check criteria", () => {
  const expected = JSON.parse(readFileSync("scripts/content/language-criteria.json","utf8"));
  for (const q of [...languageQuestions, ...grammarQuestions]) {
    assert.deepEqual(q.criteria, expected[q.id], q.id);
    assert.ok(q.criteria.length >= 2, q.id);
  }
  assert.match(languageQuestions.find(q => q.id === "grid-french-fetes-written").prompt, /venir/);
});

test("source corrections remain in the generated language lessons", () => {
  const sanskrit = JSON.parse(readFileSync("scripts/content/sanskrit-lessons.json", "utf8"));
  const kannada = JSON.parse(readFileSync("scripts/content/kannada-lessons.json", "utf8"));
  const french = JSON.parse(readFileSync("scripts/content/french-lessons.json", "utf8"));
  const text = (rows, slug) => JSON.stringify(rows.find(row => row[0] === slug));
  assert.match(text(sanskrit, "tat-tvam"), /वटफल/);
  assert.match(text(sanskrit, "vijayatam"), /भामाशाह/);
  assert.match(text(kannada, "ninna"), /ತಿರಸ್ಕರಿಸಿ/);
  assert.match(text(kannada, "urida-baduku"), /ದುರ್ಗಪ್ಪ/);
  assert.match(text(french, "mode"), /superlative/);
});

test("reported time expressions in the practice deck use the reporting date", () => {
  const deck = readFileSync("content/chapters/english-grammar-300-practice.md", "utf8");
  const answer = (number) => {
    const block = deck.split("### " + number + ". ")[1].split("### ")[0];
    return block.match(/<details><summary>Show answer<\/summary><p>(.*?)<\/p><\/details>/)[1];
  };
  assert.match(answer(252), /three days before/);
  assert.match(answer(253), /that day/);
  assert.match(answer(255), /previous night/);
  assert.match(answer(256), /two weeks earlier/);
  assert.match(answer(259), /that week/);
});
