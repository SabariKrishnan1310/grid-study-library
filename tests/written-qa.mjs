import { chromium } from "playwright-core";
import assert from "node:assert/strict";

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const base = process.env.GRID_TEST_URL || "http://127.0.0.1:18768/grid-study-library";
try {
  for (const width of [390, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(base + "/practice/");
    await page.getByLabel("Examination", { exact: true }).selectOption("grade-9-annual-2027");
    await page.getByLabel("Subject", { exact: true }).selectOption("Mathematics");
    await page.getByLabel("Question type").selectOption("Written response");
    await page.getByLabel("Your written response").fill("27 students");
    await page.getByRole("button", { name: "Reveal model response" }).click();
    await page.getByText("Self-check criteria").waitFor();
    await page.getByRole("button", { name: "Needs review", exact: true }).click();
    await page.getByText("Self-assessment saved on this device.").waitFor();
    await page.getByRole("button", { name: "Review mistakes" }).click();
    await page.getByLabel("Your written response").waitFor();
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false);
    await page.goto(base + "/grammar/");
    await page.getByLabel("Question type").selectOption("Written response");
    await page.getByLabel("Your written response").waitFor();
    assert.deepEqual(errors, []);
    await context.close();
    console.log("Written practice passed at width", width);
  }
} finally { await browser.close(); }
