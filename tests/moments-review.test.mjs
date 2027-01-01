import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const slugs = ["adventures-of-toto", "happy-prince", "last-leaf", "beggar"];
const ledger = JSON.parse(read("docs/qa/academic-excellence/moments-close-reading-ledger.json"));
const questions = JSON.parse(read("lib/literature-questions.ts").split("export const literatureQuestions: PracticeQuestion[] = ")[1].trim().replace(/;$/, ""));
for (const slug of slugs) {
  test(`Moments ${slug} has reviewed editions and linked questions`, () => {
    for (const tier of ["academic", "revision", "recall"]) {
      const id = `grade-9-english-${slug}-reviewed-grid-${tier}`;
      const source = read(`content/chapters/${id}.md`);
      assert.match(source, /Additional source-checked study/);
      const row = ledger.find(item => item.resourceId === id);
      assert.ok(row);
      assert.equal(row.sha256, createHash("sha256").update(source).digest("hex"));
      assert.equal(row.academicStatus, "partial-source-review");
    }
    const chapter = `grade-9-english-${slug}-reviewed-grid-academic`;
    const linked = questions.filter(q => q.chapter === chapter);
    assert.equal(linked.length, 3);
    assert.ok(linked.some(q => q.type === "MCQ" && q.options.includes(q.answer)));
    assert.ok(linked.filter(q => q.type === "Written response").every(q => q.criteria?.length >= 2));
  });
}
