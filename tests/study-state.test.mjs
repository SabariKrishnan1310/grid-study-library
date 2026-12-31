import test from "node:test";
import assert from "node:assert/strict";
import {
  validReadiness,
  validResume,
  validProgress,
  validRecent,
} from "../lib/study-state.ts";

test("readiness accepts only known statuses and safe chapter ids", () => {
  assert.deepEqual(
    validReadiness({
      "chapter-1": "Exam-ready",
      "chapter-2": "In review",
      bad: "done",
      "../path": "Unread",
    }),
    { "chapter-1": "Exam-ready", "chapter-2": "In review" },
  );
  assert.deepEqual(validReadiness(null), {});
  assert.deepEqual(validReadiness([]), {});
});
test("resume and progress reject corrupt local state", () => {
  assert.equal(validResume({ id: "../bad", opened: 4 }), null);
  assert.equal(validResume({ id: "valid", opened: Infinity }), null);
  assert.deepEqual(validResume({ id: "valid", opened: 4 }), {
    id: "valid",
    opened: 4,
  });
  assert.deepEqual(
    validProgress({ good: 50, bad: 101, negative: -1, text: "20" }),
    { good: 50 },
  );
});
test("recent history is validated, deduplicated and bounded", () => {
  assert.deepEqual(validRecent(["one", "one", "../bad", null, "two"]), [
    "one",
    "two",
  ]);
  assert.equal(
    validRecent(Array.from({ length: 30 }, (_, i) => "chapter-" + i)).length,
    20,
  );
});
