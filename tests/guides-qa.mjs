import { chromium } from "playwright-core";
import assert from "node:assert/strict";

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const base = process.env.GRID_TEST_URL || "http://127.0.0.1:18768/grid-study-library";
const subjects = ["perimeter-area", "motion", "force", "sound", "mixtures", "probability", "sequences", "english-grammar", "english-writing", "english-reading", "reproduction", "classification"];
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("response", (response) => { if (response.status() >= 400) errors.push(response.status() + " " + response.url()); });
    for (const subject of subjects) {
      for (const tier of ["academic", "revision", "recall"]) {
        const response = await page.goto(base + "/chapter/grade-9-" + subject + "-guided-" + tier + "/");
        assert.equal(response.status(), 200);
        await page.locator(".chapter-content h2").first().waitFor();
        if (tier === "academic") {
          const figure = page.locator('img[src*="grid-guide-"]');
          await figure.waitFor();
          await figure.evaluate((img) => img.decode());
          assert.ok(await figure.evaluate((img) => img.naturalWidth > 0));
        }
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      }
    }
    for (const subject of ["number-systems", "polynomials", "triangles", "quadrilaterals", "coordinates", "atoms-molecules", "structure-atom", "fundamental-cell", "tissues"]) {
      for (const tier of ["academic", "revision", "recall"]) {
        const response = await page.goto(base + "/chapter/grade-9-" + subject + "-study-grid-" + tier + "/");
        assert.equal(response.status(), 200);
        await page.getByRole("heading", { name: tier === "academic" || ["number-systems", "polynomials", "triangles", "quadrilaterals", "coordinates"].includes(subject) ? /Guided (practice|study) supplement|Guided recall/ : /Guided (revision|recall)/ }).waitFor();
        if (tier === "academic") {
          const figure = page.locator('img[src*="grid-guide-"]');
          await figure.evaluate((img) => img.decode());
          assert.ok(await figure.evaluate((img) => img.naturalWidth > 0));
        }
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
      }
    }
    assert.deepEqual(errors, []);
    await page.close();
    console.log("Guided editions passed", width);
  }
} finally { await browser.close(); }
