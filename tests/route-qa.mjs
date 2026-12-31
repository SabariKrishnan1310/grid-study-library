import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";

const base = process.env.GRID_TEST_URL || "http://localhost:8766";
const catalog = JSON.parse(fs.readFileSync("generated/catalog.json", "utf8"));
const routes = [
  "/",
  "/library/",
  "/exams/",
  "/appearance/",
  "/offline/",
  "/studio/",
  "/practice/",
  "/papers/",
  "/examination/",
  "/flashcards/",
  "/grammar/",
  "/poetry/",
  "/atlas/",
  "/lab/",
  "/workspace/",
  "/production/",
  ...catalog.map((chapter) => "/chapter/" + chapter.id + "/"),
];
const viewports = [1440, 1024, 778, 390, 320];
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const checkpoint = "reports/route-qa.partial.json";
const rows =
  process.env.GRID_QA_RESUME && fs.existsSync(checkpoint)
    ? JSON.parse(fs.readFileSync(checkpoint, "utf8"))
    : [];
try {
  for (const width of viewports)
    for (const scheme of ["light", "dark"]) {
      if (
        rows.filter((r) => r.width === width && r.scheme === scheme).length ===
        routes.length
      )
        continue;
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        colorScheme: scheme,
        serviceWorkers: "block",
      });
      const page = await context.newPage();
      let current;
      page.on("pageerror", (e) =>
        current?.errors.push("exception: " + e.message),
      );
      page.on("console", (m) => {
        if (["error", "warning"].includes(m.type()))
          current?.errors.push("console: " + m.text());
      });
      page.on("response", (r) => {
        if (r.status() >= 400)
          current?.errors.push("HTTP " + r.status() + " " + r.url());
      });
      page.on("requestfailed", (r) => {
        if (!r.failure()?.errorText.includes("ABORTED"))
          current?.errors.push(
            "request: " + r.url() + " " + r.failure()?.errorText,
          );
      });
      await page.addInitScript(() => {
        window.__qa = { shifts: 0, csp: [] };
        document.addEventListener("securitypolicyviolation", (e) =>
          window.__qa.csp.push(e.violatedDirective),
        );
        try {
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries())
              if (!entry.hadRecentInput) window.__qa.shifts += entry.value;
          }).observe({ type: "layout-shift", buffered: true });
        } catch {}
      });
      for (const route of routes) {
        current = {
          route,
          width,
          scheme,
          errors: [],
          accessibility: [],
          overflow: false,
          mathErrors: 0,
          mathCount: 0,
        };
        rows.push(current);
        try {
          const response = await page.goto(base + route, { waitUntil: "load" });
          current.status = response?.status();
          await page.evaluate(
            () =>
              new Promise((resolve) =>
                requestAnimationFrame(() => requestAnimationFrame(resolve)),
              ),
          );
          const metrics = await page.evaluate(() => ({
            overflow: document.documentElement.scrollWidth > innerWidth + 1,
            mathErrors: document.querySelectorAll(".math-error").length,
            mathCount: document.querySelectorAll(".katex").length,
            shifts: window.__qa.shifts,
            csp: window.__qa.csp,
          }));
          Object.assign(current, metrics);
          const axe = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
            .analyze();
          current.accessibility = axe.violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            targets: v.nodes.map((n) => n.target),
          }));
        } catch (error) {
          current.errors.push(String(error));
        }
      }
      await context.close();
      fs.mkdirSync("reports", { recursive: true });
      fs.writeFileSync(checkpoint, JSON.stringify(rows));
      console.log("Checked", routes.length, "routes at", width, scheme);
    }
} finally {
  await browser.close();
}
fs.mkdirSync("reports", { recursive: true });
fs.writeFileSync("reports/route-qa.json", JSON.stringify(rows, null, 2));
fs.rmSync(checkpoint, { force: true });
const failures = rows.filter(
  (r) =>
    r.status !== 200 ||
    r.errors.length ||
    r.accessibility.length ||
    r.overflow ||
    r.mathErrors ||
    r.shifts > 0.1 ||
    r.csp?.length,
);
console.log(
  "Route/viewport results:",
  rows.length,
  "failures:",
  failures.length,
);
for (const row of failures.slice(0, 30)) console.log(JSON.stringify(row));
if (failures.length) process.exitCode = 1;
