import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
const root = process.argv[2] || "content/editions";
const tiers = ["academic", "revision", "recall"];
const errors = [];
let dirs;
try {
  dirs = await readdir(root, { withFileTypes: true });
} catch {
  console.error("Edition directory unavailable:", root);
  process.exit(1);
}
const ids = new Set();
for (const dir of dirs.filter((d) => d.isDirectory())) {
  const path = join(root, dir.name);
  let manifest;
  try {
    manifest = JSON.parse(await readFile(join(path, "manifest.json"), "utf8"));
  } catch {
    errors.push(path + ": missing or invalid manifest");
    continue;
  }
  if (
    typeof manifest.id !== "string" ||
    !/^[a-z0-9-]+$/.test(manifest.id) ||
    ids.has(manifest.id)
  )
    errors.push(path + ": invalid or duplicate id");
  ids.add(manifest.id);
  if (
    !manifest.title ||
    !manifest.subject ||
    !Array.isArray(manifest.sources) ||
    !manifest.sources.length ||
    !manifest.sources.every(
      (s) => typeof s.reference === "string" && s.reference.trim(),
    )
  )
    errors.push(path + ": title, subject and source references required");
  for (const tier of tiers) {
    try {
      const content = await readFile(join(path, tier + ".md"), "utf8");
      if (!content.trim() || /\[INSERT |\[TODO\]/i.test(content))
        errors.push(path + ": empty or placeholder " + tier);
    } catch {
      errors.push(path + ": missing " + tier);
    }
  }
}
if (!ids.size) errors.push("No chapter manifests found");
console.log(JSON.stringify({ chapters: ids.size, errors }, null, 2));
if (errors.length) process.exitCode = 1;
