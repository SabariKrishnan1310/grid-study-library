import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const base = process.env.GRID_TEST_URL || "http://127.0.0.1:18768/grid-study-library";
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(base + "/examination/");
    await page.getByLabel("Paper selection").selectOption("annual-advanced-mathematics");
    await page.getByLabel("Include answer key").check();
    for (const [label, extension] of [["Download HTML", "html"], ["Download Markdown", "md"]]) {
      const pending = page.waitForEvent("download");
      await page.getByRole("button", { name: label }).click();
      const download = await pending;
      assert.equal(download.suggestedFilename(), "annual-advanced-mathematics." + extension);
      assert.match(await readFile(await download.path(), "utf8"), /Answer key and self-check criteria/);
    }
    await page.emulateMedia({ media: "print" });
    assert.equal(await page.locator(".paper-print").isVisible(), true);
    assert.equal(await page.locator(".practice-page").isVisible(), false);
    assert.equal(await page.getByText("Answer key and self-check criteria").isVisible(), true);
    await page.emulateMedia({ media: "screen" });
    await page.getByRole("button", { name: "Start paper" }).click();
    await page.getByRole("button", { name: "Question 6", exact: true }).click();
    await page.getByLabel("Your written response").fill("18 + 14 − 5 = 27");
    await page.reload();
    await page.getByLabel("Your written response").waitFor();
    assert.equal(await page.getByLabel("Your written response").inputValue(), "18 + 14 − 5 = 27");
    page.once("dialog", (dialog) => dialog.accept());
    await page.getByRole("button", { name: "Submit paper" }).click();
    await page.getByRole("heading", { name: /Result/ }).waitFor();
    const response = page.locator(".practice-feedback").filter({ hasText: "In a class, 18 study French" });
    for (let i = 0; i < 3; i++) await response.getByRole("checkbox").nth(i).check();
    await response.getByRole("button", { name: "Save self-assessment" }).click();
    await response.getByRole("button", { name: "Assessment saved" }).waitFor();
    assert.deepEqual(errors, []);
    await page.close();
    console.log("Written paper and print passed", width);
  }
} finally { await browser.close(); }
