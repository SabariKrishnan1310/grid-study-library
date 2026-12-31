import { chromium } from "playwright-core";
import assert from "node:assert/strict";

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const base = process.env.GRID_TEST_URL || "http://127.0.0.1:18768/grid-study-library";
try {
  for (const width of [390, 1440]) {
    const context = await browser.newContext({ viewport: { width, height: 844 } });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(base + "/examination/");
    await page.getByRole("heading", { name: "Examination Hall" }).waitFor();
    await page.getByLabel("Paper selection").selectOption("science-foundations");
    await page.getByRole("heading", { name: "Science · Foundations practice" }).waitFor();
    await page.getByRole("button", { name: "Start paper" }).click();
    await page.getByText("Section A · Multiple choice").waitFor();
    await page.getByLabel("Filtration", { exact: true }).check();
    await page.getByRole("button", { name: "Mark for review", exact: true }).click();
    await page.reload();
    await page.getByRole("button", { name: "Marked for review", exact: true }).waitFor();
    assert.equal(await page.getByLabel("Filtration", { exact: true }).isChecked(), true);
    await page.getByRole("button", { name: "Question 8", exact: true }).click();
    await page.getByText("Section B · Short responses").waitFor();
    await page.getByLabel("Your answer").fill("homogeneous");
    page.once("dialog", (dialog) => dialog.accept());
    await page.getByRole("button", { name: "Submit paper" }).click();
    await page.getByRole("heading", { name: /Result/ }).waitFor();
    assert.deepEqual(errors, []);
    await context.close();
    console.log("Examination Hall passed at width", width);
  }
} finally {
  await browser.close();
}
