import fs from "node:fs";
import { createHash } from "node:crypto";
import matter from "gray-matter";
import { marked } from "marked";

const hash = value => createHash("sha256").update(value).digest("hex");
export function reviewUnits(markdown) {
  const tokens = marked.lexer(markdown);
  let heading = [];
  const units = [];
  for (const token of tokens) {
    if (token.type === "heading") {
      heading = heading.slice(0, token.depth - 1);
      heading[token.depth - 1] = token.text;
    } else if (!["space", "hr", "def"].includes(token.type) && token.raw.trim()) {
      units.push({ index: units.length + 1, type: token.type,
        heading: heading.filter(Boolean).join(" / "), sha256: hash(token.raw),
        text: token.raw, status: "unverified", evidence: [] });
    }
  }
  return units;
}

if (process.argv[1] && import.meta.url === new URL("file://" + process.argv[1]).href) {
  const inventory = fs.readFileSync("reports/academic-excellence/inventory.jsonl", "utf8")
    .trim().split("\n").map(JSON.parse);
  const id = process.argv[2];
  if (!id) throw Error("Pass a resource ID or --summary");
  const packet = r => {
    const raw = fs.readFileSync(r.sourceFile, "utf8");
    if (hash(raw) !== r.contentHash) throw Error("Stale inventory: " + r.resourceId);
    return { resourceId: r.resourceId, sourceHash: r.contentHash, edition: r.edition,
      sources: r.declaredSources, previousReviews: r.reviewerEvidence,
      units: reviewUnits(matter(raw).content) };
  };
  if (id === "--summary") {
    const rows = inventory.map(r => {
      const p = packet(r);
      return { resourceId: p.resourceId, sourceHash: p.sourceHash, units: p.units.length,
        types: p.units.reduce((a,u) => (a[u.type] = (a[u.type] || 0) + 1, a), {}) };
    });
    fs.writeFileSync("reports/academic-excellence/review-units-summary.jsonl",
      rows.map(r => JSON.stringify(r)).join("\n") + "\n");
    console.log(JSON.stringify({ resources: rows.length, units: rows.reduce((n,r) => n+r.units,0) }));
  } else {
    const row = inventory.find(r => r.resourceId === id);
    if (!row) throw Error("Unknown resource: " + id);
    console.log(JSON.stringify(packet(row), null, 2));
  }
}
