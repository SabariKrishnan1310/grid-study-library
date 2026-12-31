import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";

// Convert reviewed edition sources to the library's Markdown format. Existing
// files are never overwritten. Run with --write to create files.
const root = "content/editions";
const write = process.argv.includes("--write");
let dirs;
try {
  dirs = await readdir(root, { withFileTypes: true });
} catch {
  console.error("No edition sources found at " + root);
  process.exit(1);
}
const output = [];
const seen = new Set();
for (const dir of dirs.filter((d) => d.isDirectory())) {
  const path = join(root, dir.name);
  const m = JSON.parse(await readFile(join(path, "manifest.json"), "utf8"));
  if (
    !/^[a-z0-9-]+$/.test(m.id || "") ||
    seen.has(m.id) ||
    !m.title ||
    !m.subject ||
    !m.board ||
    !Number.isInteger(m.grade) ||
    !Array.isArray(m.sources) ||
    !m.sources.length
  )
    throw Error("Invalid manifest: " + path);
  seen.add(m.id);
  for (const tier of ["academic", "revision", "recall"]) {
    const body = await readFile(join(path, tier + ".md"), "utf8");
    if (!body.trim() || /\[INSERT |\[TODO\]/i.test(body))
      throw Error("Incomplete: " + path + "/" + tier);
    const id = m.id + "-grid-" + tier;
    const metadata = {
      id,
      title: m.title,
      subject: m.subject,
      grade: m.grade,
      board: m.board,
      chapter: m.chapter || 0,
      kind: tier === "academic" ? "Notes" : "Revision",
    };
    const front = Object.entries(metadata)
      .map(([k, v]) => k + ": " + JSON.stringify(v))
      .join("\n");
    const refs = m.sources
      .map((s) => "- " + String(s.reference || "").replace(/[\r\n]/g, " "))
      .join("\n");
    output.push({
      path: join("content/chapters", id + ".md"),
      body:
        "---\n" +
        front +
        "\n---\n" +
        body +
        "\n\n## Source references\n\n" +
        refs +
        "\n",
    });
  }
}
if (!output.length) throw Error("No chapter editions found");
if (write) {
  // Check all targets before creating any. Exclusive writes protect existing work.
  for (const item of output)
    await writeFile(item.path, item.body, { flag: "wx" });
}
console.log(
  JSON.stringify(
    { mode: write ? "write" : "preview", files: output.map((o) => o.path) },
    null,
    2,
  ),
);
