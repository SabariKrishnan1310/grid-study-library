import fs from "node:fs";
import { examSchedules } from "../../lib/exam-portions.ts";
const dir = "reports/academic-excellence/";
const inventory = fs.readFileSync(dir + "inventory.jsonl", "utf8").trim().split("\n").map(JSON.parse);
const byId = new Map(inventory.map(r => [r.resourceId, r]));
const stop = new Set(["the", "and", "of", "to", "in", "a", "an", "for", "ch", "old", "new", "unit", "grade", "book", "with"]);
const words = s => new Set(s.toLowerCase().normalize("NFKC").match(/[\p{L}\p{M}\p{N}]+/gu)?.filter(w => !stop.has(w)) || []);
const records = [];
for (const exam of examSchedules) for (const day of exam.days) for (const portion of day.portions) {
  for (const topic of portion.topics) {
    const terms = words(topic);
    const candidates = (portion.resources || []).map(id => byId.get(id)).filter(Boolean)
      .map(r => {
        const title = words(r.title);
        const shared = [...terms].filter(w => title.has(w)).length;
        return { id: r.resourceId, title: r.title, shared,
          ratio: terms.size ? shared / terms.size : 0 };
      }).sort((a,b) => b.ratio-a.ratio || b.shared-a.shared || a.id.localeCompare(b.id));
    const titleMatches = candidates.filter(c => c.ratio >= 0.5 && c.shared > 0);
    records.push({ exam: exam.id, date: day.date, subject: portion.subject, topic,
      status: "unverified", mapping: titleMatches.length ? "title-overlap" :
        candidates.length ? "portion-level-only" : "no-candidate",
      candidates: (titleMatches.length ? titleMatches : candidates).slice(0, 8)
        .map(({id,title}) => ({ id, title })),
      note: "Candidate discovery only. Confirm topic coverage against the prescribed source." });
  }
}
fs.writeFileSync(dir + "syllabus-candidates.jsonl", records.map(r => JSON.stringify(r)).join("\n") + "\n");
const counts = Object.fromEntries(["title-overlap","portion-level-only","no-candidate"].map(k =>
  [k, records.filter(r => r.mapping === k).length]));
console.log(JSON.stringify({ topics: records.length, ...counts }, null, 2));
