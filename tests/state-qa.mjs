import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
const base = process.env.GRID_TEST_URL || "http://localhost:8766";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const results = [];
try {
  for (const width of [1440, 390])
    for (const scheme of ["light", "dark"]) {
      const context = await browser.newContext({
        viewport: { width, height: 900 },
        colorScheme: scheme,
        serviceWorkers: "block",
      });
      const page = await context.newPage();
      let current;
      page.on("pageerror", (e) => current?.errors.push(e.message));
      const audit = async (name) => {
        current = { name, width, scheme, errors: [], violations: [] };
        results.push(current);
        try {
          await page.waitForFunction(() => !document.getAnimations().some(
            animation => animation instanceof CSSTransition && animation.playState === "running"
          ));
          const axe = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
            .analyze();
          current.violations = axe.violations.map((v) => ({
            id: v.id,
            impact: v.impact,
            targets: v.nodes.map((n) => n.target),
          }));
          current.overflow = await page.evaluate(
            () => document.documentElement.scrollWidth > innerWidth + 1,
          );
        } catch (e) {
          current.errors.push(String(e));
        }
      };
      await page.goto(base);
      await page.getByRole("button", { name: /Search library/ }).click();
      await page
        .getByRole("textbox", { name: "Search topics, chapters or subjects" })
        .fill("mixtures");
      await audit("Search results dialog");
      await page
        .getByRole("textbox", { name: "Search topics, chapters or subjects" })
        .fill("no match xyz");
      await audit("Search empty state");
      await page.keyboard.press("Escape");
      if (width < 900) {
        await page.getByRole("button", { name: "Toggle navigation" }).click();
        await audit("Mobile navigation expanded");
      }
      await page.goto(base + "/library/");
      await page.getByRole("button", { name: "Saved", exact: true }).click();
      await audit("Library saved empty state");
      await page.goto(base + "/exams/");
      await page
        .getByRole("button", { name: /Grade 9 Science Revision/ })
        .click();
      await audit("Official exam collection");
      await page.getByLabel("Name your exam list").fill("QA collection");
      await page.getByRole("button", { name: "Create list" }).click();
      await page.getByLabel("Add chapter").selectOption({ index: 1 });
      await page.getByRole("button", { name: "Delete list" }).click();
      await audit("Personal list deletion confirmation");
      await page.goto(base + "/appearance/");
      for (const theme of [
        "GRID Horizon",
        "Daylight",
        "Night",
        "Minimalism",
        "Swiss Style",
        "Neo Swiss",
        "Editorial Style",
        "Aurora",
        "Solar",
        "Monochrome",
      ]) {
        await page
          .getByRole("button", { name: new RegExp(theme) })
          .first()
          .click();
        await audit("Theme " + theme);
      }
      await page.goto(
        base +
          "/chapter/grade-9-maths-ch6-measuring-space-perimeter-area-exam-sheet/",
      );
      await page.getByRole("button", { name: "Reading mode" }).click();
      await audit("Reader focus mode");
      await page.getByText("Export", { exact: true }).click();
      await audit("Reader export menu");
      await page.keyboard.press("Escape");
      if (width < 900) {
        await page
          .locator("details > summary")
          .filter({ hasText: "On this page" })
          .click();
        await audit("Mobile chapter outline");
      }
      await context.close();
    }
} finally {
  await browser.close();
}
fs.mkdirSync("reports", { recursive: true });
fs.writeFileSync("reports/state-qa.json", JSON.stringify(results, null, 2));
const failures = results.filter(
  (r) => r.errors.length || r.violations.length || r.overflow,
);
console.log("States", results.length, "failures", failures.length);
for (const r of failures) console.log(JSON.stringify(r));
if (failures.length) process.exitCode = 1;
