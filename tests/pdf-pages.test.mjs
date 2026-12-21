import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const catalog = JSON.parse(fs.readFileSync("generated/catalog.json", "utf8"));
for (const chapter of catalog.filter((item) => item.pdfOnly)) {
  test(chapter.id + " retains original pages and accessible transcripts", () => {
    const images = [...chapter.html.matchAll(/<img[^>]+src="([^"]+)"[^>]*>/g)];
    const transcripts = chapter.html.match(/<summary>Read page text<\/summary>/g) || [];
    assert.ok(images.length > 0);
    assert.equal(images.length, transcripts.length);
    for (const [, src] of images) {
      const file = "public/media/" + src.split("/").at(-1);
      assert.ok(fs.statSync(file).size > 0, file);
    }
    assert.equal((chapter.html.match(/width="\d+" height="\d+" alt="Original page/g) || []).length, images.length);
  });
}
