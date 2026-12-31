import { readFile } from "node:fs/promises";
import { chapterGroups, variant } from "../../lib/groups.ts";

const chapters = JSON.parse(await readFile("generated/catalog.json", "utf8"));
const rows = chapterGroups(chapters).map((group) => {
  const labels = group.items.map(variant);
  return {
    subject: group.items[0].subject,
    title: group.title,
    resources: group.items.map((c) => ({ id: c.id, label: variant(c) })),
    academic: labels.includes("GRID Academic Edition"),
    revision: labels.includes("GRID Revision Edition"),
    recall: labels.includes("GRID Recall Edition"),
  };
});
console.log(
  JSON.stringify(
    {
      chapterGroups: rows.length,
      withAllThree: rows.filter((r) => r.academic && r.revision && r.recall)
        .length,
      note: "Presence checks only. Edition completeness requires source and editorial review.",
      chapters: rows,
    },
    null,
    2,
  ),
);
