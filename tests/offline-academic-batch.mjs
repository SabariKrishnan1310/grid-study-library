import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createHash } from "node:crypto";

const base = process.env.GRID_TEST_URL || "http://localhost:8766";
const ids = (process.env.GRID_QA_CHAPTER_IDS || "").split(",").filter(Boolean);
if (!ids.length || ids.some(id => !/^[a-z0-9-]+$/.test(id)))
  throw Error("Supply comma-separated chapter IDs in GRID_QA_CHAPTER_IDS");
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const context = await browser.newContext();
const digest = data => createHash("sha256").update(data).digest("hex");
const catalogHash = digest(fs.readFileSync("generated/catalog.json"));
const results = [];
try {
  const page = await context.newPage();
  for (const id of ids) {
    const result = {
      id,
      sourceHash: digest(fs.readFileSync("content/chapters/" + id + ".md")),
      catalogHash,
      errors: [],
    };
    try {
      const route = base + "/chapter/" + id + "/";
      await page.goto(route);
      await page.getByRole("button", { name: "Download offline" }).click();
      await page.getByText("Chapter saved for offline reading").waitFor();
      await context.setOffline(true);
      await page.goto(route);
      await page.locator("article.reading-paper").waitFor();
      const broken = await page.locator("article.reading-paper img").evaluateAll(
        images => images.filter(img => !img.complete || img.naturalWidth === 0).map(img => img.src)
      );
      assert.deepEqual(broken, []);
      await page.getByRole("button", { name: "Remove offline copy" }).click();
      await page.getByText("Offline copy removed").waitFor();
    } catch (error) {
      result.errors.push(String(error));
    } finally {
      await context.setOffline(false);
    }
    results.push(result);
  }
} finally {
  await browser.close();
}
const output = process.env.GRID_QA_OUTPUT || "/tmp/grid-offline-academic.json";
fs.writeFileSync(output, JSON.stringify(results, null, 2) + "\n");
const failed = results.filter(r => r.errors.length);
console.log(JSON.stringify({ chapters: results.length, failed }, null, 2));
if (failed.length) process.exitCode = 1;
