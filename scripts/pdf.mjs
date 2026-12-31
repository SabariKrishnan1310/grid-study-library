import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright-core";
import { printCSS } from "./print-style.mjs";
import { standaloneMathCSS } from "./math-style.mjs";
const mathCSS = standaloneMathCSS();
const kannadaFont = fs.readFileSync("public/fonts/grid-kannada.woff2").toString("base64");
const kannadaCSS = `@font-face{font-family:GridKannada;src:url(data:font/woff2;base64,${kannadaFont}) format("woff2");font-weight:400}body{font-family:Arial,GridKannada,sans-serif}h1,h2,h3,h4{font-family:Georgia,GridKannada,serif}`;
const hindiFont = fs.readFileSync("public/fonts/grid-devanagari.woff2").toString("base64");
const hindiCSS = `@font-face{font-family:GridHindi;src:url(data:font/woff2;base64,${hindiFont}) format("woff2");font-weight:400}body{font-family:Arial,GridHindi,sans-serif}h1,h2,h3,h4{font-family:Georgia,GridHindi,serif}`;
const catalog = JSON.parse(fs.readFileSync("generated/catalog.json", "utf8"));
fs.mkdirSync("public/downloads", { recursive: true });
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const mime = {
  svg: "image/svg+xml",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
};
function embedded(html) {
  return html.replace(
    /(src|href)="([^"]*\/media\/([^"/]+))"/g,
    (m, attr, src, name) => {
      const f = path.join("public/media", decodeURIComponent(name));
      if (!fs.existsSync(f)) return m;
      const ext = path.extname(f).slice(1).toLowerCase();
      return (
        attr +
        '="data:' +
        (mime[ext] || "application/octet-stream") +
        ";base64," +
        fs.readFileSync(f).toString("base64") +
        '"'
      );
    },
  );
}
let browser;
const executable =
  process.env.CHROME_PATH ||
  (fs.existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined);
try {
  browser = await chromium.launch({
    executablePath: executable,
    headless: true,
    args: ["--no-sandbox"],
  });
} catch (e) {
  throw Error(
    "Install Chromium with npx playwright-core install chromium or set CHROME_PATH. " +
      e.message,
  );
}
const page = await browser.newPage();
for (const c of catalog) {
  const clean = c.html.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/i, "");
  // Interactive HTML archives may show only one card at a time. Print their
  // complete reading content with answers expanded into static sections.
  const hasDisclosures = [
    ...clean.matchAll(/<summary\b[^>]*>[\s\S]*?<\/summary>/gi),
  ].some(([summary]) => /answer/i.test(summary));
  const printContent = hasDisclosures
    ? clean
        .replace(/<details\b[^>]*>/gi, '<section class="print-answer">')
        .replace(
          /<summary\b[^>]*>[\s\S]*?<\/summary>/gi,
          "<p><strong>Answer</strong></p>",
        )
        .replace(/<\/details>/gi, "</section>")
    : clean;
  const doc =
    '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>' +
    esc(c.title) +
    "</title><style>" +
    printCSS +
    (c.html.includes('class="grid-math') ? mathCSS : "") +
    (/\p{Script=Devanagari}/u.test(c.title + c.source) ? hindiCSS : "") +
    (/\p{Script=Kannada}/u.test(c.title + c.source) ? kannadaCSS : "") +
    "</style></head><body><header><p>" +
    esc(c.subject) +
    " · Grade " +
    c.grade +
    "</p><h1>" +
    esc(c.title) +
    "</h1></header>" +
    embedded(clean) +
    "</body></html>";
  const dest = "public/downloads/" + c.id;
  fs.writeFileSync(dest + ".html", doc);
  fs.writeFileSync(dest + ".md", c.source);
  const originalPdf = c.archive?.replace(/\.html$/i, ".pdf");
  if (
    originalPdf &&
    originalPdf.endsWith(".pdf") &&
    fs.existsSync("public/archive/" + originalPdf)
  ) {
    fs.copyFileSync("public/archive/" + originalPdf, dest + ".pdf");
  } else if (
    !hasDisclosures &&
    c.archive?.endsWith(".html") &&
    fs.existsSync("public/archive/" + c.archive)
  ) {
    await page.goto(
      pathToFileURL(path.resolve("public/archive", c.archive)).href,
      { waitUntil: "domcontentloaded" },
    );
    await page.emulateMedia({ media: "print" });
    await page.evaluate(() =>
      Promise.race([
        document.fonts.ready,
        new Promise((r) => setTimeout(r, 3000)),
      ]),
    );
    await page.pdf({
      path: dest + ".pdf",
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: false,
    });
  } else {
    await page.setContent(
      hasDisclosures
        ? doc.replace(embedded(clean), () => embedded(printContent))
        : doc,
      { waitUntil: "load" },
    );
    await page.pdf({
      path: dest + ".pdf",
      printBackground: true,
      preferCSSPageSize: true,
      displayHeaderFooter: false,
    });
  }
}
await browser.close();
console.log("Generated " + catalog.length + " chapter downloads");
