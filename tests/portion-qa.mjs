import { chromium } from "playwright-core";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const catalog = JSON.parse(readFileSync("generated/catalog.json", "utf8"));
const resources = catalog.filter((c) =>
  /^grade-9-.+-study-grid-(academic|revision|recall)$/.test(c.id),
);
const base =
  process.env.GRID_TEST_URL || "http://127.0.0.1:18768/grid-study-library";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const issues = [];
try {
  for (const width of [390, 1440]) {
    const context = await browser.newContext({
      viewport: { width, height: 900 },
    });
    for (let i = 0; i < resources.length; i += 8) {
      await Promise.all(
        resources.slice(i, i + 8).map(async (resource) => {
          const page = await context.newPage();
          const errors = [];
          page.on("pageerror", (error) => errors.push(error.message));
          page.on("response", (response) => {
            if (response.status() >= 400)
              errors.push(response.status() + " " + response.url());
          });
          try {
            const response = await page.goto(
              base + "/chapter/" + resource.id + "/",
            );
            assert.equal(response.status(), 200);
            await page.locator(".chapter-content").waitFor();
            const state = await page
              .locator(".chapter-content")
              .evaluate(async (content) => {
                const images = [...content.querySelectorAll("img")];
                for (const image of images) {
                  image.loading = "eager";
                  try {
                    await image.decode();
                  } catch {}
                }
                return {
                  broken: images
                    .filter((image) => !image.naturalWidth)
                    .map((image) => image.src),
                  imageCount: images.length,
                  text: content.textContent.trim().length,
                  overflow:
                    document.documentElement.scrollWidth > innerWidth + 1,
                };
              });
            assert.ok(state.text > 80);
            if (!resource.id.endsWith("-recall"))
              assert.ok(state.imageCount > 0);
            assert.deepEqual(state.broken, []);
            assert.equal(state.overflow, false);
            assert.deepEqual(errors, []);
          } catch (error) {
            issues.push({
              id: resource.id,
              width,
              error: String(error),
              errors,
            });
          } finally {
            await page.close();
          }
        }),
      );
    }
    await context.close();
    console.log("Checked", resources.length, "resources at", width);
  }
} finally {
  await browser.close();
}
if (issues.length) {
  console.error(JSON.stringify(issues, null, 2));
  process.exitCode = 1;
}
