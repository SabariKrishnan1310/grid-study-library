import { chromium } from "playwright-core";
import assert from "node:assert/strict";

const base = process.env.GRID_TEST_URL || "http://localhost:8766";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
try {
  const context = await browser.newContext();
  const page = await context.newPage();
  let release;
  const gate = new Promise((resolve) => { release = resolve; });
  await page.route("**/_next/static/**/*.js", async (route) => {
    await gate;
    await route.continue();
  });
  try {
    await page.goto(base + "/chapter/grade-9-maths-ch6-measuring-space-perimeter-area-exam-sheet/", { waitUntil: "commit" });
    const save = page.getByRole("button", { name: "Save chapter" });
    await save.waitFor({ state: "visible" });
    assert.equal(await save.isDisabled(), true, "Reader must wait for hydration");
    release();
    await page.locator('button[aria-label="Save chapter"]:enabled').waitFor();
    await save.click();
    await page.locator('button[aria-label="Save chapter"][aria-pressed="true"]').waitFor();
    await save.click();
    await page.locator('button[aria-label="Save chapter"][aria-pressed="false"]').waitFor();
    console.log("Delayed reader hydration passed");
  } finally {
    release();
    await context.close();
  }
} finally {
  await browser.close();
}
