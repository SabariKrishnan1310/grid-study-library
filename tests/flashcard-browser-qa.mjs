import { chromium } from "playwright-core";
import assert from "node:assert/strict";

const base = process.env.GRID_TEST_URL || "http://127.0.0.1:18780/grid-study-library";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium", args: ["--no-sandbox"],
});
try {
  for (const width of [390, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
    await page.goto(base + "/flashcards/");
    const heading = page.locator(".practice-question h2");
    await heading.waitFor();
    const first = await heading.innerText();
    assert.ok(await page.getByRole("list", { name: "Answer choices" }).getByRole("listitem").count() >= 2);
    await page.getByLabel("Due for review").check();
    await page.getByRole("button", { name: "Reveal answer" }).click();
    await page.getByRole("button", { name: "Again", exact: true }).click();
    const second = await heading.innerText();
    assert.notEqual(second, first);
    await page.getByRole("button", { name: "Reveal answer" }).click();
    await page.getByRole("button", { name: "Good", exact: true }).click();
    assert.notEqual(await heading.innerText(), second);
    await page.getByLabel("Examination", { exact: true }).selectOption("grade-9-preparatory-2027");
    await heading.waitFor();
    assert.equal(await page.getByLabel("Examination", { exact: true }).inputValue(), "grade-9-preparatory-2027");
    await page.getByLabel("Examination", { exact: true }).selectOption("grade-9-annual-2027");
    await heading.waitFor();
    assert.deepEqual(errors, []);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false);
    await context.close();
    console.log("Flashcards and exam scope passed", width);
  }
} finally { await browser.close(); }
