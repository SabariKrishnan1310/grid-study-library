import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { examSchedules } from "../lib/exam-portions.ts";

const catalog = JSON.parse(readFileSync("generated/catalog.json", "utf8"));
const ids = new Set(catalog.map((c) => c.id));
test("official exam schedules have chronological dates and valid resource links", () => {
  assert.deepEqual(
    examSchedules.map((s) => s.id),
    ["grade-9-preparatory-2027", "grade-9-annual-2027"],
  );
  for (const schedule of examSchedules) {
    assert.equal(new Set(schedule.ids).size, schedule.ids.length);
    for (const id of schedule.ids) assert.ok(ids.has(id), "Missing " + id);
    let previous = "";
    for (const day of schedule.days) {
      assert.ok(day.date > previous);
      previous = day.date;
      assert.ok(day.portions.length);
      for (const portion of day.portions) {
        assert.ok(portion.subject && portion.topics.length);
        for (const id of portion.resources || []) {
          assert.ok(ids.has(id), "Missing " + id);
          assert.ok(schedule.ids.includes(id), "Not in pack " + id);
        }
      }
    }
  }
});

test("guided companions are linked to relevant exam portions", () => {
  const portions = examSchedules.flatMap((schedule) =>
    schedule.days.flatMap((day) => day.portions),
  );
  const maths = portions.find((portion) => portion.subject === "Mathematics · New book");
  assert.ok(maths.resources.includes("grade-9-perimeter-area-guided-academic"));
  const prose = portions.find((portion) => portion.subject === "Beehive · Prose");
  assert.ok(!prose.resources.includes("grade-9-sound-guided-academic"));
  const biology = portions.find((portion) => portion.subject === "Biology");
  assert.ok(biology.resources.includes("grade-9-reproduction-guided-academic"));
});
