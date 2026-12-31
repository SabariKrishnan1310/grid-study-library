import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const slugs = ["everest","raman","guest","sorrow","new-areas","hands","raidas","rahim","agnipath","song","memory","library","gillu","unakoti"];
test("Hindi editions retain their source text, diagrams and practice", () => {
  for (const slug of slugs) for (const tier of ["academic","revision","recall"]) {
    const source = readFileSync(`content/editions/grade-9-hindi-${slug}-reviewed/${tier}.md`, "utf8").trim();
    const published = readFileSync(`content/chapters/grade-9-hindi-${slug}-reviewed-grid-${tier}.md`, "utf8");
    assert.ok(published.includes(source), slug + " " + tier);
    assert.ok(source.includes(`grid-hindi-${slug}.svg`));
    assert.ok(/[\u0900-\u097f]/u.test(source));
    const svg = readFileSync(`public/media/grid-hindi-${slug}.svg`, "utf8");
    assert.ok(svg.includes("@font-face") && svg.includes("<title>"));
  }
});
