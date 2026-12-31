import { readdir, readFile, writeFile, access, unlink } from "node:fs/promises";
import { constants } from "node:fs";
import { join } from "node:path";

// Convert reviewed edition sources to the library's Markdown format. Existing
// files are never overwritten. Run with --write to create files.
const root = process.env.GRID_EDITION_ROOT || "content/editions";
const destination = process.env.GRID_EDITION_DEST || "content/chapters";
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
      .map((s) => {
        const reference = String(s.reference || "").replace(/[\r\n]/g, " ");
        if (!s.url) return "- " + reference;
        const url = new URL(s.url);
        if (url.protocol !== "https:") throw Error("Source URL must use HTTPS");
        return "- [" + reference.replace(/[\[\]]/g, "") + "](" + url.href.replace(/\)/g, "%29") + ")";
      })
      .join("\n");
    output.push({
      path: join(destination, id + ".md"),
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
  // Check all targets before creating any. Exclusive writes also protect
  // against another publisher creating a file after this check.
  for (const item of output) {
    try {
      await access(item.path, constants.F_OK);
      throw new Error("Destination already exists: " + item.path);
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
  }
  const created = [];
  try {
    for (const item of output) {
      await writeFile(item.path, item.body, { flag: "wx" });
      created.push(item.path);
    }
  } catch (error) {
    // Remove only files created by this invocation.
    await Promise.all(created.map((path) => unlink(path)));
    throw error;
  }
}
console.log(
  JSON.stringify(
    { mode: write ? "write" : "preview", files: output.map((o) => o.path) },
    null,
    2,
  ),
);
