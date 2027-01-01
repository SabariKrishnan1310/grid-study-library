import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createHash } from "node:crypto";
import { questions } from "../lib/practice-data.ts";

test("review records match current mathematics and science questions", () => {
  const subjects = new Set(["Mathematics", "Advanced Mathematics", "Science", "Biology", "Chemistry", "Physics", "Advanced Science"]);
  const selected = questions.filter(q => subjects.has(q.subject));
  const rows = fs.readFileSync("reports/academic-excellence/math-science-question-review.jsonl", "utf8").trim().split("\n").map(JSON.parse);
  assert.equal(rows.length, selected.length);
  const byId = new Map(rows.map(r => [r.id, r]));
  for (const q of selected) {
    assert.equal(byId.get(q.id)?.hash, createHash("sha256").update(JSON.stringify(q)).digest("hex"), q.id);
    if (q.type === "Written response") {
      assert.ok(q.criteria?.length >= 2, q.id);
      assert.ok(!q.criteria.some(c => /connect the explanation|show the relevant rule|show the reasoning or evidence/i.test(c)), q.id);
    }
  }
});
