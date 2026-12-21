import { chromium } from "playwright-core";
import fs from "node:fs";
import assert from "node:assert/strict";

const base = process.env.GRID_TEST_URL || "http://localhost:8766";
const catalog = JSON.parse(fs.readFileSync("generated/catalog.json", "utf8"));
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const issues = [];
const checks = [];
const routes = [
  "/",
  "/library/",
  "/exams/",
  "/appearance/",
  "/offline/",
  "/studio/",
  ...catalog.map((c) => "/chapter/" + c.id + "/"),
];
const record = (kind, detail) => issues.push({ kind, detail });

try {
  for (const viewport of process.env.GRID_QA_INTERACTIONS_ONLY
    ? []
    : [
        { width: 1440, height: 900 },
        { width: 390, height: 844 },
        { width: 320, height: 720 },
      ]) {
    const context = await browser.newContext({
      viewport,
      colorScheme: viewport.width < 500 ? "light" : "dark",
    });
    const page = await context.newPage();
    page.on("pageerror", (error) => record("pageerror", error.message));
    page.on("console", (message) => {
      if (["error", "warning"].includes(message.type()))
        record("console", message.text());
    });
    page.on("response", (response) => {
      if (response.status() >= 400)
        record("http", response.status() + " " + response.url());
    });
    page.on("requestfailed", (request) => {
      if (!request.failure()?.errorText.includes("ABORTED"))
        record("request", request.url() + " " + request.failure()?.errorText);
    });
    for (const route of routes) {
      try {
        const response = await page.goto(base + route, { waitUntil: "load" });
        if (!response?.ok()) record("route", route + " " + response?.status());
        const dimensions = await page.evaluate(() => ({
          scroll: document.documentElement.scrollWidth,
          width: innerWidth,
        }));
        if (dimensions.scroll > dimensions.width + 1)
          record(
            "overflow",
            viewport.width + " " + route + " " + JSON.stringify(dimensions),
          );
        if (await page.locator(".math-error").count())
          record("math-error", route);
      } catch (e) {
        record("navigation", route + " " + e.message);
      }
    }
    checks.push(
      "Crawled " + routes.length + " routes at " + viewport.width + "px",
    );
    await context.close();
  }
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
    acceptDownloads: true,
  });
  const page = await context.newPage();
  await page.goto(base);
  await page.getByRole("button", { name: "Search library" }).click();
  const search = page.getByRole("textbox", {
    name: "Search topics, chapters or subjects",
  });
  await search.fill("   ");
  await page.getByText("Explore chapters").waitFor();
  await search.fill("🧪 غير موجود " + "x".repeat(300));
  await page.getByText("No chapters found. Try another search.").waitFor();
  assert.ok((await search.inputValue()).length <= 200);
  await search.press("Escape");
  assert.equal(await page.getByRole("dialog").count(), 0);
  await page.getByRole("button", { name: "Search library" }).click();
  await search.fill("perimeter");
  await page.getByRole("link", { name: /Measuring Space/ }).click();
  await page.getByRole("button", { name: "Print original PDF" }).waitFor();
  assert.ok((await page.locator(".katex").count()) > 0);
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await page.getByRole("button", { name: "Reading mode" }).click();
  await page.getByRole("button", { name: "Exit focus" }).click();
  await page.getByText("Export", { exact: true }).click();
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Markdown" }).click();
  const download = await downloadPromise;
  assert.ok(download.suggestedFilename().endsWith(".md"));
  const popupPromise = page.waitForEvent("popup");
  await page.getByRole("button", { name: "Print original PDF" }).click();
  const popup = await popupPromise;
  await popup.waitForLoadState();
  assert.ok(popup.url().endsWith(".pdf"));
  await popup.close();
  checks.push(
    "Search, Unicode/long input, Escape, save, reading mode, Markdown export and PDF print",
  );
  await page.goto(base + "/library/?subject=Mathematics");
  await page.getByRole("button", { name: "Science", exact: true }).click();
  await page.waitForURL("**/library/?subject=Science");
  await page.goBack();
  await page
    .getByRole("heading", { name: "Mathematics", exact: true })
    .waitFor();
  await page
    .getByRole("textbox", { name: "Filter chapters" })
    .fill("nothing matches");
  await page.getByRole("button", { name: "Clear filters" }).click();
  checks.push("Library subject history, empty state and reset");
  await page.goto(base + "/exams/");
  await page.getByPlaceholder("Name your exam list").fill("QA revision");
  await page.getByRole("button", { name: "Create list" }).click();
  await page.getByLabel("Add chapter").selectOption({ index: 1 });
  await page.getByRole("button", { name: "Remove chapter" }).click();
  await page.getByRole("button", { name: "Delete list" }).click();
  await page.getByRole("button", { name: "Confirm deletion" }).click();
  checks.push("Personal exam list creation, chapter add/remove and deletion");
  await page.goto(base + "/appearance/");
  await page.getByRole("button", { name: "New theme" }).click();
  await page.getByLabel("Theme name").fill("QA theme");
  await page.getByRole("button", { name: "Save and apply" }).click();
  assert.equal(
    await page.locator("html").getAttribute("data-style"),
    "qa-theme",
  );
  await page.getByRole("button", { name: "Toggle light and dark" }).click();
  checks.push("Theme editing, saving and light/dark toggle");
  await page.goto(base + "/studio/");
  await page.getByLabel("Headline").fill("QA heading");
  const exportPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export settings" }).click();
  assert.equal((await exportPromise).suggestedFilename(), "home.json");
  checks.push("Homepage editor preview and settings export");
  await context.close();
} catch (error) {
  record("interaction", error.message);
} finally {
  await browser.close();
}
const report = { checks, issues };
fs.writeFileSync("/tmp/grid-browser-qa.json", JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
if (issues.length) process.exitCode = 1;
