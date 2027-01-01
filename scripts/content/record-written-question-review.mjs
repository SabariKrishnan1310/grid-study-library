// Validate the reviewed written-response snapshot. Changed questions require review.
import fs from "node:fs";
import { createHash } from "node:crypto";
import { questions } from "../../lib/practice-data.ts";

const file = "reports/academic-excellence/written-question-review.jsonl";
const records = fs.readFileSync(file, "utf8").trim().split("\n").map(JSON.parse);
const selected = questions.filter(q => q.id.startsWith("grid-written-"));
const byId = new Map(records.map(r => [r.id, r]));
if (byId.size !== records.length || records.length !== selected.length) throw Error("Review inventory changed");
for (const q of selected) {
  const hash = createHash("sha256").update(JSON.stringify(q)).digest("hex");
  if (byId.get(q.id)?.hash !== hash) throw Error("Review required for " + q.id);
  if (!fs.existsSync("content/chapters/" + q.chapter + ".md")) throw Error("Missing chapter for " + q.id);
}
console.log("Written-response snapshot matches " + selected.length + " questions.");
