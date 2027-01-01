import fs from "node:fs/promises";
import path from "node:path";
import { createWriteStream } from "node:fs";
import { once } from "node:events";
import { createHash } from "node:crypto";
import { chromium } from "playwright-core";
import AxeBuilder from "@axe-core/playwright";

const base = process.env.GRID_TEST_URL || "http://127.0.0.1:18766";
const widths = (process.env.GRID_QA_WIDTHS || "320,390,768,1024,1440").split(",").map(Number);
const schemes = (process.env.GRID_QA_SCHEMES || "light,dark").split(",");
const catalog = JSON.parse(await fs.readFile("generated/catalog.json", "utf8"));
const allRoutes = ["/","/library/","/board/","/workspace/","/exams/","/practice/","/papers/","/flashcards/",
  "/grammar/","/poetry/","/atlas/","/appearance/","/offline/","/studio/","/lab/","/production/","/examination/",
  ...catalog.map(c => "/chapter/" + c.id + "/")];
const routeFilter = process.env.GRID_QA_ROUTE_FILTER;
const routes = routeFilter ? allRoutes.filter(route => new RegExp(routeFilter).test(route)) : allRoutes;
if (!routes.length) throw Error("The route filter selected no routes");
const output = process.env.GRID_QA_OUTPUT || "reports/academic-excellence/browser-matrix.jsonl";
await fs.mkdir(path.dirname(path.resolve(output)), { recursive: true });
const hash = createHash("sha256");
async function fingerprint(directory, include = /\.(?:ts|tsx|css|mjs)$/) {
  for (const entry of (await fs.readdir(directory, { withFileTypes: true })).sort((a,b) => a.name.localeCompare(b.name))) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) await fingerprint(file, include);
    else if (include.test(file)) hash.update(file).update(await fs.readFile(file));
  }
}
hash.update(await fs.readFile("generated/catalog.json"));
for (const directory of ["app", "components", "lib", "scripts"]) await fingerprint(directory);
await fingerprint("content/chapters", /\.md$/);
await fingerprint("public/media", /./);
await fingerprint("public/archive", /./);
hash.update(await fs.readFile("public/sw.js"));
const metadata = { fingerprint: hash.digest("hex"), routes, widths, schemes,
  axe: process.env.GRID_QA_AXE !== "0" };
const metaFile = output + ".meta.json";
const completed = new Set();
let previousFailures = 0;
if (process.env.GRID_QA_RESUME === "1") {
  const old = JSON.parse(await fs.readFile(metaFile, "utf8"));
  if (JSON.stringify(old) !== JSON.stringify(metadata)) throw Error("Audit inputs changed; start a fresh matrix");
  for (const line of (await fs.readFile(output, "utf8")).trim().split("\n").filter(Boolean)) {
    const row = JSON.parse(line);
    completed.add(JSON.stringify([row.route, row.width, row.scheme]));
    if (row.errors.length || row.accessibility?.length) previousFailures++;
  }
} else await fs.writeFile(metaFile, JSON.stringify(metadata, null, 2) + "\n");
const stream = createWriteStream(output, { flags: process.env.GRID_QA_RESUME === "1" ? "a" : "w" });
let total = completed.size, failed = previousFailures;
try {
  for (const width of widths) for (const scheme of schemes) {
    // Chromium and axe retain memory across hundreds of navigations. Bound the
    // lifetime of each browser so a long audit cannot exhaust the host.
    const batchSize = Number(process.env.GRID_QA_BATCH_SIZE || 80);
    if (!Number.isInteger(batchSize) || batchSize < 1) throw Error("Invalid batch size");
    const remaining = routes.filter(route => !completed.has(JSON.stringify([route, width, scheme])));
    for (let offset = 0; offset < remaining.length; offset += batchSize) {
    const batch = remaining.slice(offset, offset + batchSize);
    // An unavailable preview server invalidates the batch. Preserve completed
    // rows and stop so the run can be resumed after the service recovers.
    let available = false;
    for (let attempt = 0; attempt < 3 && !available; attempt++) {
      try {
        const response = await fetch(base + "/", { signal: AbortSignal.timeout(5000) });
        available = response.ok;
      } catch {}
      if (!available) await new Promise(resolve => setTimeout(resolve, 1000));
    }
    if (!available) throw Error("Preview server unavailable; restart it and resume the audit");
    const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || "/usr/bin/chromium",
      args: ["--no-sandbox"] });
    try {
    const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme,
      serviceWorkers: "block" });
    let index = 0;
    await Promise.all(Array.from({length: Number(process.env.GRID_QA_WORKERS || 4)}, async () => {
      const page = await context.newPage();
      let row;
      page.on("pageerror", e => row?.errors.push("Exception: " + e.message));
      page.on("console", m => {
        if (["error","warning"].includes(m.type())) row?.errors.push("Console: " + m.text());
      });
      page.on("response", r => { if (r.status() >= 400) row?.errors.push("HTTP " + r.status() + " " + r.url()); });
      page.on("requestfailed", r => {
        if (!r.failure()?.errorText.includes("ABORTED")) row?.errors.push("Request: " + r.url());
      });
      while (index < batch.length) {
        const route = batch[index++];
        row = { route, width, scheme, errors: [], accessibility: null };
        try {
          const response = await page.goto(base + route, { waitUntil: "load", timeout: 45000 });
          if (response?.status() !== 200) row.errors.push("Page status " + response?.status());
          await page.waitForFunction(() => !!document.documentElement.dataset.scheme);
          // Contrast measurements must use the settled theme, not an
          // intermediate frame of the colour transition.
          await page.waitForFunction(() => !document.getAnimations().some(
            animation => animation instanceof CSSTransition && animation.playState === "running"
          ));
          const metrics = await page.evaluate(async () => {
            await Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 5000))]);
            const images = [...document.querySelectorAll("main img")];
            await Promise.all(images.map(async image => {
              image.loading = "eager";
              try { await Promise.race([image.decode(), new Promise(r => setTimeout(r, 5000))]); } catch {}
            }));
            return {
              overflow: document.documentElement.scrollWidth > innerWidth + 1,
              brokenImages: images.filter(i => !i.naturalWidth).map(i => i.currentSrc || i.src),
              mathErrors: document.querySelectorAll(".katex-error,.math-error").length,
              brokenOutline: [...document.querySelectorAll(".contents a[href^='#'],.mobile-contents a[href^='#']")]
                .map(a => a.getAttribute("href").slice(1)).filter(id => !document.getElementById(id)),
              renderedScheme: document.documentElement.dataset.scheme
            };
          });
          Object.assign(row, metrics);
          if (metrics.renderedScheme !== scheme) row.errors.push("Unexpected theme: " + metrics.renderedScheme);
          if (metrics.overflow || metrics.brokenImages.length || metrics.mathErrors || metrics.brokenOutline.length)
            row.errors.push("Layout, image, math or outline failure");
          if (process.env.GRID_QA_AXE !== "0") {
            const result = await new AxeBuilder({ page }).withTags(["wcag2a","wcag2aa","wcag21a","wcag21aa"]).analyze();
            row.accessibility = result.violations.map(v => ({ id: v.id, impact: v.impact, targets: v.nodes.map(n => n.target) }));
          }
        } catch (error) { row.errors.push(String(error)); }
        total++;
        if (row.errors.length || row.accessibility?.length) failed++;
        stream.write(JSON.stringify(row) + "\n");
      }
      await page.close();
    }));
    await context.close();
    } finally { await browser.close(); }
    }
    console.log("Checked", routes.length, "routes at", width, scheme, "cumulative failures", failed);
  }
} finally {
  stream.end();
  await once(stream, "finish");
}
console.log(JSON.stringify({ total, failed, output }));
if (failed) process.exitCode = 1;
