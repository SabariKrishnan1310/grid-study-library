import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import fs from "node:fs";

const base = process.env.GRID_TEST_URL || "http://localhost:8766";
const catalog = JSON.parse(fs.readFileSync("generated/catalog.json", "utf8"));
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const context = await browser.newContext({ acceptDownloads: true });
const page = await context.newPage();
page.setDefaultTimeout(20000);
const rows = [];
try {
  for (const chapter of catalog) {
    const row = { id: chapter.id, checks: [], errors: [] };
    rows.push(row);
    try {
      const response = await page.goto(base + "/chapter/" + chapter.id + "/");
      assert.equal(response.status(), 200);
      await page.waitForFunction(
        () => !!document.documentElement.dataset.style,
      );
      const save = page.getByRole("button", { name: "Save chapter" });
      await save.click();
      assert.equal(await save.getAttribute("aria-pressed"), "true");
      await save.click();
      assert.equal(await save.getAttribute("aria-pressed"), "false");
      row.checks.push("bookmark");
      await page.getByRole("button", { name: "Reading mode" }).click();
      await page.getByRole("button", { name: "Exit focus" }).click();
      row.checks.push("focus mode");
      const anchors = await page
        .locator(".contents a[href^='#']")
        .evaluateAll((links) =>
          links.map((a) => ({
            target: a.getAttribute("href").slice(1),
            exists: !!document.getElementById(a.getAttribute("href").slice(1)),
          })),
        );
      assert.ok(
        anchors.every((a) => a.exists),
        "Broken outline target",
      );
      row.checks.push("outline targets");
      const opened = context.waitForEvent("page");
      await page.getByRole("button", { name: "Print original PDF" }).click();
      const pdf = await opened;
      await pdf.waitForURL("**/downloads/" + chapter.id + ".pdf");
      assert.ok(pdf.url().endsWith("/downloads/" + chapter.id + ".pdf"));
      assert.equal((await context.request.get(pdf.url())).status(), 200);
      await pdf.close();
      row.checks.push("original PDF print");
      await page.locator(".download-menu summary").click();
      for (const [label, ext] of [
        ["PDF", "pdf"],
        ["HTML", "html"],
        ["Markdown", "md"],
      ]) {
        const pending = page.waitForEvent("download");
        await page.getByRole("button", { name: label, exact: true }).click();
        const download = await pending;
        assert.equal(download.suggestedFilename(), chapter.id + "." + ext);
        assert.equal(await download.failure(), null);
      }
      await page.locator(".download-menu summary").click();
      row.checks.push("PDF, HTML and Markdown export");
      if (chapter.archive) {
        const pending = page.waitForEvent("download");
        await page
          .getByRole("link", { name: "Download original source" })
          .click();
        const download = await pending;
        assert.equal(download.suggestedFilename(), chapter.archive);
        assert.equal(await download.failure(), null);
        row.checks.push("original source download");
      }
      await page.getByRole("button", { name: "Download offline" }).click();
      await page.getByText("Chapter saved for offline reading").waitFor();
      await page.getByRole("button", { name: "Remove offline copy" }).click();
      await page.getByText("Offline copy removed").waitFor();
      row.checks.push("offline save and removal");
      // Avoid a toast from the previous operation matching the next chapter.
    } catch (error) {
      row.errors.push(String(error));
    }
  }
} finally {
  await context.close();
  await browser.close();
}
fs.mkdirSync("reports", { recursive: true });
fs.writeFileSync("reports/reader-qa.json", JSON.stringify(rows, null, 2));
const failures = rows.filter((r) => r.errors.length);
console.log(
  "Reader matrix:",
  rows.length,
  "pages,",
  failures.length,
  "failures",
);
for (const row of failures) console.log(row.id, row.errors);
if (failures.length) process.exitCode = 1;
