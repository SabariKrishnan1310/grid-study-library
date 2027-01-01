import test from "node:test";
import assert from "node:assert/strict";
import { reviewUnits } from "../scripts/content/review-packet.mjs";

test("review packets preserve code, tables, headings and stable hashes", () => {
  const input = "## Motion\n\nSpeed changes.\n\n```python\nprint(1)\n```\n\n| A | B |\n| - | - |\n| 1 | 2 |\n";
  const units = reviewUnits(input);
  assert.deepEqual(units.map(u => u.type), ["paragraph", "code", "table"]);
  assert.ok(units.every(u => u.heading === "Motion" && u.status === "unverified"));
  assert.deepEqual(units.map(u => u.sha256), reviewUnits(input).map(u => u.sha256));
  assert.notEqual(units[0].sha256, reviewUnits(input.replace("Speed", "Velocity"))[0].sha256);
});
