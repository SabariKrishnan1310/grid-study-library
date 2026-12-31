import { chromium } from "playwright-core";
import assert from "node:assert/strict";

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const base = process.env.GRID_TEST_URL || "http://127.0.0.1:18768/grid-study-library";
const slugs = ["history-early","history-state","geography-surface","geography-climate","geography-life","civics-democracy","civics-elections","economics-choice","price-puzzle"];
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("response", r => { if (r.status() >= 400) errors.push(r.status() + " " + r.url()); });
    for (const slug of slugs) {
      for (const tier of ["academic", "revision", "recall"]) {
        const response = await page.goto(base + "/chapter/grade-9-" + slug + "-reviewed-grid-" + tier + "/");
        assert.equal(response.status(), 200);
        await page.locator(".chapter-content h2").first().waitFor();
        if (tier === "academic") {
          const img = page.locator('img[src*="grid-social-"], img[src*="grid-guide-ppc"], img[src*="grid-guide-mango-market"]');
          await img.evaluate(el => el.decode());
          assert.ok(await img.evaluate(el => el.naturalWidth > 0));
        }
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      }
    }
    await page.goto(base + "/exams/");
    assert.deepEqual(errors, []);
    await page.close();
    console.log("Social editions passed", width);
  }
} finally { await browser.close(); }
