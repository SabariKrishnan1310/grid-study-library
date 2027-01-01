import { chromium } from "playwright-core";
import fs from "node:fs/promises";

const catalog = JSON.parse(await fs.readFile("generated/catalog.json", "utf8"));
const base = process.env.GRID_TEST_URL || "http://127.0.0.1:18766";
const widths = (process.env.GRID_QA_WIDTHS || "390,1440").split(",").map(Number);
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});
const results = [];
try {
  for (const width of widths) {
    const context = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: "block" });
    let index = 0;
    await Promise.all(Array.from({ length: Number(process.env.GRID_QA_WORKERS || 4) }, async () => {
      const page = await context.newPage();
      let row;
      page.on("pageerror", error => row?.errors.push("exception: " + error.message));
      page.on("console", message => {
        if (["error", "warning"].includes(message.type())) row?.errors.push("console: " + message.text());
      });
      page.on("response", response => {
        if (response.status() >= 400) row?.errors.push("HTTP " + response.status() + " " + response.url());
      });
      page.on("requestfailed", request => {
        if (!request.failure()?.errorText.includes("ABORTED")) row?.errors.push("request: " + request.url());
      });
      while (index < catalog.length) {
        const chapter = catalog[index++];
        row = { id: chapter.id, width, errors: [] };
        results.push(row);
        try {
          const response = await page.goto(base + "/chapter/" + chapter.id + "/", { waitUntil: "load", timeout: 45000 });
          if (response?.status() !== 200) row.errors.push("page status " + response?.status());
          const metrics = await page.evaluate(async () => {
            const article = document.querySelector("article.reading-paper");
            const images = [...(article?.querySelectorAll("img") || [])];
            await Promise.all(images.map(async image => {
              image.loading = "eager";
              try {
                await Promise.race([image.decode(), new Promise((_, reject) => setTimeout(() => reject(Error("image timeout")), 8000))]);
              } catch {}
            }));
            return {
              article: !!article,
              textLength: article?.textContent?.trim().length || 0,
              overflow: document.documentElement.scrollWidth > innerWidth + 1,
              brokenImages: images.filter(image => !image.naturalWidth).map(image => image.currentSrc || image.src),
              mathErrors: article?.querySelectorAll(".katex-error, .math-error").length || 0,
              mathCount: article?.querySelectorAll(".katex").length || 0,
            };
          });
          Object.assign(row, metrics);
          if (!metrics.article || metrics.textLength < 80 || metrics.overflow || metrics.brokenImages.length || metrics.mathErrors)
            row.errors.push("content or layout check failed");
        } catch (error) { row.errors.push(String(error)); }
      }
      await page.close();
    }));
    await context.close();
    console.log("Checked", catalog.length, "resources at", width);
  }
} finally { await browser.close(); }
await fs.mkdir("reports", { recursive: true });
await fs.writeFile("reports/all-resources-browser.json", JSON.stringify(results, null, 2));
const failures = results.filter(row => row.errors.length);
console.log("Resource browser checks", results.length, "failures", failures.length);
for (const failure of failures.slice(0, 30)) console.log(JSON.stringify(failure));
if (failures.length) process.exitCode = 1;
