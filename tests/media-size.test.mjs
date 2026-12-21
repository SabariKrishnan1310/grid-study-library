import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("imported chapter images reserve space before loading", () => {
  const catalog = JSON.parse(fs.readFileSync("generated/catalog.json", "utf8"));
  for (const chapter of catalog) {
    for (const [tag] of chapter.html.matchAll(/<img\b[^>]*>/gi)) {
      assert.match(tag, /\bwidth="\d+"/, chapter.id + ": missing width");
      assert.match(tag, /\bheight="\d+"/, chapter.id + ": missing height");
    }
  }
});
