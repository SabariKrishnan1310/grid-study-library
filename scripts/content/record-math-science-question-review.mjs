// Validate the manually reviewed snapshot. New or changed questions require
// a fresh academic review before their evidence is added to the ledger.
import fs from "node:fs";
import { createHash } from "node:crypto";
import { questions } from "../../lib/practice-data.ts";

const subjects = new Set(["Mathematics", "Advanced Mathematics", "Science", "Biology", "Chemistry", "Physics", "Advanced Science"]);
const selected = questions.filter(q => subjects.has(q.subject));
const records = fs.readFileSync("reports/academic-excellence/math-science-question-review.jsonl", "utf8").trim().split("\n").map(JSON.parse);
const byId = new Map(records.map(r => [r.id, r]));
if (byId.size !== records.length || records.length !== selected.length) throw Error("Review inventory changed");
for (const q of selected) {
  const digest = createHash("sha256").update(JSON.stringify(q)).digest("hex");
  if (byId.get(q.id)?.hash !== digest) throw Error("Academic review required for " + q.id);
}
console.log("Mathematics and science review snapshot matches " + selected.length + " questions.");
