import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

test("AI notes distinguish model purpose from training approach", () => {
  for (const id of ["generative-ai-one-page-review", "grade-9-ai-unit-4-generative-ai-notes"]) {
    const note = readFileSync(`content/chapters/${id}.md`, "utf8");
    assert.match(note, /discriminative/i);
    assert.match(note, /generative/i);
    assert.doesNotMatch(note, /discriminative\/supervised|unsupervised or self-supervised learning \/ generative/i);
  }
});
