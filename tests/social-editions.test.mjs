import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { socialQuestions } from "../lib/social-questions.ts";

test("social practice covers every reviewed chapter with distinct response types", () => {
  assert.equal(socialQuestions.length, 50);
  for (const chapter of new Set(socialQuestions.map((q) => q.chapter))) {
    const items = socialQuestions.filter((q) => q.chapter === chapter);
    assert.equal(items.filter((q) => q.type === "MCQ").length, 3);
    assert.equal(items.filter((q) => q.type === "Fill in the blank").length, 1);
    assert.equal(items.filter((q) => q.type === "Written response").length, 1);
    assert.ok(existsSync("content/chapters/" + chapter + ".md"));
  }
  assert.ok(socialQuestions.filter((q) => q.type === "MCQ").some((q) => q.options.indexOf(q.answer) > 0));
});

test("reviewed edition source files and published bodies stay in sync", () => {
  const slugs = ["history-early","history-state","geography-surface","geography-climate","geography-life","civics-democracy","civics-democracy-old","civics-elections","economics-choice","price-puzzle"];
  for (const slug of slugs) {
    for (const tier of ["academic","revision","recall"]) {
      const source = readFileSync(`content/editions/grade-9-${slug}-reviewed/${tier}.md`, "utf8").trim();
      const published = readFileSync(`content/chapters/grade-9-${slug}-reviewed-grid-${tier}.md`, "utf8");
      assert.ok(published.includes(source), slug + " " + tier);
    }
  }
});
