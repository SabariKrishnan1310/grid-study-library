import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

test("curated Python workshop examples produce the documented outputs", () => {
  const source = readFileSync("content/chapters/grade-9-ai-python-study-grid-academic.md", "utf8");
  const blocks = [...source.matchAll(/\x60\x60\x60python\n([\s\S]*?)\n\x60\x60\x60/g)].map((match) => match[1]);
  assert.equal(blocks.length, 5);
  const cases = [
    [0, "Asha\n14\n", "Asha will be 15 next year"],
    [1, "39\n", "Try again"],
    [1, "40\n", "Pass"],
    [1, "80\n", "Distinction"],
    [1, "101\n", "Invalid mark"],
    [2, "", "15"],
    [3, "", "3\n2\n1"],
    [4, "", "15.0"],
  ];
  for (const [index, input, expected] of cases) {
    const result = spawnSync("python3", ["-c", blocks[index]], { input, encoding: "utf8", timeout: 2000 });
    assert.equal(result.status, 0, result.stderr);
    const output = result.stdout.replace(/Name: |Age: |Mark: /g, "").trim();
    assert.equal(output, expected);
  }
});
