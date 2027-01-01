import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { questions } from "../lib/practice-data.ts";
test("language review records match current questions", () => {
  const selected = questions.filter(q => ["English","Hindi","Kannada","Sanskrit","French"].includes(q.subject));
  const records = readFileSync("reports/academic-excellence/language-question-review.jsonl","utf8").trim().split("\n").map(JSON.parse);
  assert.equal(records.length,selected.length);
  const byId = new Map(records.map(r => [r.id,r]));
  for (const q of selected) {
    assert.equal(byId.get(q.id)?.hash,createHash("sha256").update(JSON.stringify(q)).digest("hex"),q.id);
    if (q.type === "Written response") {
      assert.ok(q.criteria?.length >= 2,q.id);
      assert.ok(!q.criteria.some(c => /show the reasoning or evidence that connects the answer/i.test(c)),q.id);
    }
  }
});
