import fs from "node:fs";
const criteria = JSON.parse(fs.readFileSync("scripts/content/math-science-marking.json", "utf8"));
fs.writeFileSync("lib/math-science-marking.ts", "export const mathScienceMarking: Record<string, string[]> = " + JSON.stringify(criteria, null, 2) + ";\n");
