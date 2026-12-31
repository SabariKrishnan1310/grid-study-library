import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, readFile, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

test("edition publication previews, creates three files and preserves existing work", async () => {
  const root = await mkdtemp(join(tmpdir(), "grid-editions-"));
  try {
    const source = join(root, "source");
    const chapter = join(source, "sample");
    const dest = join(root, "dest");
    await mkdir(chapter, { recursive: true });
    await mkdir(dest);
    await writeFile(join(chapter, "manifest.json"), JSON.stringify({
      id: "sample", title: "Sample", subject: "Science", board: "CBSE",
      grade: 9, chapter: 1, sources: [{ reference: "Verified local source" }]
    }));
    for (const tier of ["academic", "revision", "recall"])
      await writeFile(join(chapter, tier + ".md"), "## " + tier);
    const run = (...args) => spawnSync(process.execPath, [
      "scripts/content/publish-editions.mjs", ...args
    ], { encoding: "utf8", env: { ...process.env, GRID_EDITION_ROOT: source, GRID_EDITION_DEST: dest } });
    assert.equal(run().status, 0);
    assert.deepEqual(await readdir(dest), []);
    assert.equal(run("--write").status, 0);
    assert.equal((await readdir(dest)).length, 3);
    const academic = join(dest, "sample-grid-academic.md");
    const original = await readFile(academic, "utf8");
    assert.match(original, /Verified local source/);
    assert.notEqual(run("--write").status, 0);
    assert.equal(await readFile(academic, "utf8"), original);
    await rm(join(dest, "sample-grid-academic.md"));
    assert.notEqual(run("--write").status, 0);
    assert.equal((await readdir(dest)).length, 2);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
