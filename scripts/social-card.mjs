import { chromium } from "playwright-core";
import { pathToFileURL } from "node:url";
import path from "node:path";

const browser = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ||
    (process.platform === "linux" ? "/usr/bin/chromium" : undefined),
  args: ["--no-sandbox"],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await page.goto(pathToFileURL(path.resolve("scripts/social-card.html")).href);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: "public/grid-share.png" });
} finally {
  await browser.close();
}
