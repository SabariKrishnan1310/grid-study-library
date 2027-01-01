import test from "node:test";
import assert from "node:assert/strict";
import { variant, chapterGroups } from "../lib/groups.ts";
test("imported guides and GRID editions have distinct labels", () => {
  assert.equal(variant({ converted: true, id: "legacy", kind: "Notes" }), "Imported study guide");
  assert.equal(variant({ id: "sample-grid-academic", kind: "Notes" }), "GRID Academic Edition");
});
test("the catalogue keeps versions of the same chapter together", () => {
  const base = { title: "Sample", grade: 9, board: "CBSE", subject: "Science", chapter: 1 };
  const groups = chapterGroups([
    { ...base, id: "sample-grid-revision", kind: "Revision" },
    { ...base, id: "sample-grid-academic", kind: "Notes" },
  ]);
  assert.equal(groups.length, 1);
  assert.deepEqual(groups[0].items.map(variant), ["GRID Academic Edition", "GRID Revision Edition"]);
});
