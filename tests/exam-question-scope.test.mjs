import test from "node:test";
import assert from "node:assert/strict";
import { questions } from "../lib/practice-data.ts";
import {
  examQuestionScopes,
  inExamQuestionScope,
} from "../lib/exam-question-scope.ts";

const prep = "grade-9-preparatory-2027";
const annual = "grade-9-annual-2027";
const included = (chapter, exam) =>
  questions
    .filter((q) => q.chapter === chapter)
    .every((q) => inExamQuestionScope(q, exam));
const excluded = (chapter, exam) =>
  questions
    .filter((q) => q.chapter === chapter)
    .every((q) => !inExamQuestionScope(q, exam));
const chapter = (name) => {
  const id = `grade-9-${name}-reviewed-grid-academic`;
  assert.ok(
    questions.some((q) => q.chapter === id),
    id,
  );
  return id;
};

test("all scope references resolve to current questions", () => {
  const chapters = new Set(questions.map((q) => q.chapter));
  const ids = new Set(questions.map((q) => q.id));
  for (const [exam, scope] of Object.entries(examQuestionScopes)) {
    for (const chapter of scope.chapters)
      assert.ok(chapters.has(chapter), exam + " " + chapter);
    for (const id of scope.questions) assert.ok(ids.has(id), exam + " " + id);
  }
});

test("core reviewed families are available in both examinations", () => {
  for (const name of [
    "history-early",
    "geography-surface",
    "civics-elections",
    "economics-choice",
    "maths-perimeter-area",
    "biology-cell",
    "ai-python",
    "english-sound-of-music",
    "french-achats",
  ]) {
    assert.ok(included(chapter(name), prep), name);
    assert.ok(included(chapter(name), annual), name);
  }
});

test("annual-only and preparatory-only portions do not leak between exams", () => {
  for (const name of [
    "geography-life",
    "history-french-revolution",
    "price-puzzle",
    "math-sets",
    "science-bonding",
    "ai-communication",
    "english-road-not-taken",
    "kannada-haraleele",
    "hindi-memory",
    "hindi-library",
  ]) {
    assert.ok(excluded(chapter(name), prep), name);
    assert.ok(included(chapter(name), annual), name);
  }
  assert.ok(included(chapter("sanskrit-aviveka"), prep));
  assert.ok(excluded(chapter("sanskrit-aviveka"), annual));
  assert.ok(excluded(chapter("sanskrit-r3"), prep));
  assert.ok(included(chapter("sanskrit-r3"), annual));
});

test("legacy duplicates and unknown examination IDs are not implicitly included", () => {
  const legacy = questions.find(
    (q) => q.chapter === "grade-9-geography-atmosphere-and-climate-notes",
  );
  assert.ok(legacy);
  assert.equal(inExamQuestionScope(legacy, prep), false);
  assert.equal(inExamQuestionScope(legacy, "unknown"), false);
});
