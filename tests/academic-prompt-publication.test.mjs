import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

for (const name of ["MASTER-PROMPT.md", "GOAL.md"]) {
  test(`Published ${name} matches the maintained specification`, () => {
    assert.equal(readFileSync(`public/academic-excellence/${name}`, "utf8"),
      readFileSync(`docs/academic-excellence/${name}`, "utf8"));
  });
}
