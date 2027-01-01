import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { protectMath } from "../math.mjs";

const root = "content/chapters";
const files = fs.readdirSync(root).filter(f => f.endsWith(".md")).sort();
const findings = [];
const subjects = {};
const ids = new Set();
for (const file of files) {
  const text = fs.readFileSync(path.join(root, file), "utf8");
  let parsed;
  try { parsed = matter(text); } catch { findings.push({file, issue:"Invalid front matter", severity:"error"}); continue; }
  const {data, content} = parsed;
  const add = (issue, severity="error") => findings.push({file, issue, severity});
  try {
    const math = protectMath(content);
    const rendered = math.restore(math.source);
    const failures = (rendered.match(/class="math-error"/g) || []).length;
    if (failures) add(failures + " equation(s) could not render");
  } catch (error) { add("Math processing failed: " + error.message); }

  subjects[data.subject || "Unclassified"] = (subjects[data.subject || "Unclassified"] || 0) + 1;
  for (const key of ["id","title","subject","grade","kind"]) if (!data[key]) add("Missing " + key);
  if (ids.has(data.id)) add("Duplicate id");
  ids.add(data.id);
  if (content.trim().length < 100) add("Very short resource", "warning");
  if (/\[INSERT |\[TODO\]|\bTODO:|lorem ipsum/i.test(content)) add("Unresolved placeholder");
  for (const match of content.matchAll(/<img\b[^>]*>/gi)) {
    const tag = match[0];
    if (!/\balt=["'][^"']+["']/i.test(tag)) add("Image missing descriptive alt");
    const src = tag.match(/\bsrc=["']__GRID_BASE__\/([^"']+)["']/i)?.[1];
    if (src && !fs.existsSync(path.join("public",src))) add("Missing local image: " + src);
  }
  if (/\\\\(?:frac|sqrt|begin|end|pi)\b/.test(content)) add("Potential double-escaped math command", "warning");
}
const report = {resources: files.length, subjects, errors: findings.filter(f=>f.severity==="error").length, warnings: findings.filter(f=>f.severity==="warning").length, scope:"Structural checks only; factual accuracy, syllabus alignment and educational clarity require source-based editorial review.", findings};
console.log(JSON.stringify(report,null,2));
if (report.errors) process.exitCode=1;
