import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

test("published Python workshop examples produce the documented outputs", () => {
  const source = readFileSync("content/chapters/grade-9-ai-python-study-grid-academic.md", "utf8");
  const data = JSON.parse(readFileSync("scripts/content/ai-python-study.json", "utf8"));
  const blocks = [...source.matchAll(/~~~python\n([\s\S]*?)\n~~~/g)].map(match => match[1]);
  assert.equal(blocks.length, data.programs.length);
  for (const [index, [title, code, input, expected]] of data.programs.entries()) {
    assert.equal(blocks[index], code, title);
    const result = spawnSync("python3", ["-c", blocks[index]], { input, encoding: "utf8", timeout: 3000 });
    assert.equal(result.status, 0, title + ": " + result.stderr);
    assert.equal(result.stdout, expected, title);
  }
});
