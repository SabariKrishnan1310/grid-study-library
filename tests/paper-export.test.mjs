import test from "node:test";
import assert from "node:assert/strict";
import { samplePapers } from "../lib/sample-papers.ts";
import { paperDocument } from "../lib/paper-export.ts";

test("paper exports include optional keys and escape HTML", () => {
  const paper = samplePapers.find(
    (p) => p.id === "annual-advanced-mathematics",
  );
  const html = paperDocument(paper, false, "html");
  const markdown = paperDocument(paper, true, "md");
  assert.match(html, /<!doctype html>/);
  assert.doesNotMatch(html, /Answer key and self-check criteria/);
  assert.match(markdown, /Answer key and self-check criteria/);
  assert.match(markdown, /Uses inclusion–exclusion/);
  assert.match(html, /&lt;|&amp;|Annual/);
  const unsafe = { ...paper, title: "<script>alert(1)</script>" };
  assert.doesNotMatch(paperDocument(unsafe, false, "html"), /<script>/);
});
