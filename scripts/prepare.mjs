import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import sanitize from "sanitize-html";
import { protectMath } from "./math.mjs";
import { scienceReading, scienceMarkdown } from "./science-diagrams.mjs";
import { decodeHTML } from "entities";
import { normalizeImportedMarkdown } from "./markdown.mjs";
const pdfPageSizes = JSON.parse(
  fs.readFileSync("scripts/pdf-page-sizes.json", "utf8"),
);
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
const dir = "content/chapters";
const tags = [
  ...sanitize.defaults.allowedTags,
  "h1",
  "h2",
  "h3",
  "h4",
  "img",
  "figure",
  "figcaption",
  "section",
  "article",
  "header",
  "aside",
  "main",
  "details",
  "summary",
  "svg",
  "g",
  "path",
  "polygon",
  "polyline",
  "line",
  "circle",
  "ellipse",
  "rect",
  "text",
  "tspan",
  "defs",
  "marker",
  "linearGradient",
  "radialGradient",
  "stop",
  "clipPath",
  "use",
  "title",
  "desc",
  "math",
  "mrow",
  "mi",
  "mn",
  "mo",
  "mfrac",
  "msup",
  "msub",
  "msqrt",
  "mtext",
  "mtable",
  "mtr",
  "mtd",
];
const attrs = [
  "class",
  "id",
  "title",
  "role",
  "aria-*",
  "alt",
  "src",
  "width",
  "height",
  "colspan",
  "rowspan",
  "scope",
  "open",
  "viewBox",
  "xmlns",
  "d",
  "fill",
  "stroke",
  "stroke-width",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-dasharray",
  "opacity",
  "fill-opacity",
  "transform",
  "points",
  "x",
  "y",
  "dx",
  "dy",
  "x1",
  "x2",
  "y1",
  "y2",
  "cx",
  "cy",
  "r",
  "rx",
  "ry",
  "text-anchor",
  "font-size",
  "font-family",
  "font-weight",
  "offset",
  "stop-color",
  "stop-opacity",
  "gradientUnits",
  "gradientTransform",
  "markerWidth",
  "markerHeight",
  "refX",
  "refY",
  "orient",
  "marker-end",
  "marker-start",
  "clip-path",
  "href",
];
function clean(html) {
  return sanitize(html.replaceAll("__GRID_BASE__", base), {
    allowedTags: tags,
    allowedAttributes: { "*": attrs },
    allowedSchemes: ["https", "http", "mailto"],
    allowProtocolRelative: false,
    parser: { lowerCaseTags: false, lowerCaseAttributeNames: false },
    disallowedTagsMode: "discard",
  });
}
// Read JPEG frame dimensions without adding an image-processing dependency.
function jpegDimensions(bytes) {
  if (bytes.length < 4 || bytes.readUInt16BE(0) !== 0xffd8) return [];
  let offset = 2;
  while (offset + 4 <= bytes.length) {
    if (bytes[offset++] !== 0xff) return [];
    while (offset < bytes.length && bytes[offset] === 0xff) offset++;
    if (offset >= bytes.length) return [];
    const marker = bytes[offset++];
    if (marker === 0xd9 || marker === 0xda) return [];
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    if (offset + 2 > bytes.length) return [];
    const length = bytes.readUInt16BE(offset);
    if (length < 2 || offset + length > bytes.length) return [];
    if ([0xc0,0xc1,0xc2,0xc3,0xc5,0xc6,0xc7,0xc9,0xca,0xcb,0xcd,0xce,0xcf].includes(marker) && length >= 7)
      return [bytes.readUInt16BE(offset + 5), bytes.readUInt16BE(offset + 3)];
    offset += length;
  }
  return [];
}
// Reserve space for imported diagrams before their files finish loading.
function sizeLocalImages(html) {
  return html.replace(/<img\b[^>]*>/gi, (tag) => {
    if (/\bwidth=/.test(tag) && /\bheight=/.test(tag)) return tag;
    const src = tag.match(/\bsrc="[^"]*\/media\/([^"?#]+)"/i)?.[1];
    if (!src) return tag;
    const mediaRoot = path.resolve("public/media");
    const file = path.resolve(mediaRoot, decodeURIComponent(src));
    if (!file.startsWith(mediaRoot + path.sep) || !fs.existsSync(file)) return tag;
    const bytes = fs.readFileSync(file);
    let width, height;
    if (file.endsWith(".png") && bytes.length >= 24) {
      width = bytes.readUInt32BE(16);
      height = bytes.readUInt32BE(20);
    } else if (/\.jpe?g$/i.test(file)) {
      [width, height] = jpegDimensions(bytes);
    } else if (file.endsWith(".svg")) {
      const root = bytes.toString("utf8").match(/<svg\b[^>]*>/i)?.[0] || "";
      width = Number(root.match(/\bwidth="([\d.]+)(?:px)?"/i)?.[1]);
      height = Number(root.match(/\bheight="([\d.]+)(?:px)?"/i)?.[1]);
      if (!width || !height) {
        const box = root
          .match(/\bviewBox="([^"]+)"/i)?.[1]
          .trim()
          .split(/[ ,]+/)
          .map(Number);
        if (box?.length === 4) [width, height] = box.slice(2);
      }
    }
    if (!width || !height || /\b(?:width|height)=/.test(tag)) return tag;
    return tag.replace(
      "<img",
      `<img width="${Math.round(width)}" height="${Math.round(height)}"`,
    );
  });
}
const catalog = [];
const ids = new Set();
for (const file of fs
  .readdirSync(dir)
  .filter((f) => f.endsWith(".md"))
  .sort()) {
  const { data: m, content } = matter(
    fs.readFileSync(path.join(dir, file), "utf8"),
  );
  for (const key of ["id", "title", "subject", "grade", "board"])
    if (m[key] === undefined || m[key] === "")
      throw Error(file + ": missing " + key);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(m.id) || ids.has(m.id))
    throw Error(file + ": invalid or duplicate id");
  ids.add(m.id);
  // Imported HTML-to-Markdown notes sometimes omit whitespace between a
  // bold label and its explanation. Keep the original source for downloads.
  const readable = m.converted ? normalizeImportedMarkdown(content) : content;
  const math = protectMath(readable);
  let html = sizeLocalImages(math.restore(clean(marked.parse(math.source))));
  if (m.pdfOnly) {
    html = html.replace(
      /<h2>Page (\d+)<\/h2>([\s\S]*?)(?=<h2>Page \d+<\/h2>|$)/g,
      (_, page, text) => {
        const image = m.id + "-page-" + page + ".webp";
        if (!fs.existsSync(path.join("public/media", image)))
          throw Error(file + ": missing original page image " + page);
        const [width, height] = pdfPageSizes[image] || [];
        if (!width || !height)
          throw Error(file + ": missing page dimensions " + page);
        return (
          "<h2>Page " +
          page +
          '</h2><figure class="original-page"><img loading="lazy" src="' +
          base +
          "/media/" +
          image +
          '" width="' +
          width +
          '" height="' +
          height +
          '" alt="Original page ' +
          page +
          ' of the PDF" /></figure>' +
          '<details class="page-transcript"><summary>Read page text</summary>' +
          text +
          "</details>"
        );
      },
    );
  }
  if (m.converted) {
    // The reader and print edition already supply the chapter title. Imported
    // titles can contain Markdown line breaks, which produce stray fragments
    // when the duplicate heading is displayed.
    const isTitle = (inner) =>
      decodeHTML(sanitize(inner, { allowedTags: [], allowedAttributes: {} }))
        .replace(/\s+/g, " ")
        .trim()
        .toLowerCase() === String(m.title).trim().toLowerCase();
    html = html
      .replace(
        /^\s*<h1\b[^>]*>([\s\S]*?)<\/h1>\s*<p>([\s\S]*?)<\/p>/i,
        (heading, first, rest) => (isTitle(first + " " + rest) ? "" : heading),
      )
      .replace(/^\s*<h1\b[^>]*>([\s\S]*?)<\/h1>/i, (heading, inner) => {
        return isTitle(inner) ? "" : heading;
      })
      .replace(/<\/strong>(?=[\p{L}\p{N}])/gu, "</strong> ");
  }
  // Native disclosures retain their keyboard behavior. Give each state its
  // own visible and accessible label, including in exported reading HTML.
  html = html.replace(
    /<summary([^>]*)>\s*Show answer\s*<\/summary>/gi,
    '<summary$1><span class="answer-closed">Show answer</span><span class="answer-open">Hide answer</span></summary>',
  );
  html = sizeLocalImages(scienceReading(html, m, base));
  let headings = [];
  let n = 0;
  html = html.replace(
    /<h([1-4])([^>]*)>([\s\S]*?)<\/h\1>/gi,
    (_, level, at, inner) => {
      const id = "section-" + ++n,
        text = decodeHTML(
          sanitize(inner, {
            allowedTags: [],
            allowedAttributes: {},
          }),
        ).trim();
      if (
        text &&
        !(level === "1" && text.toLowerCase() === String(m.title).toLowerCase())
      )
        headings.push({ id, text, level: Number(level) });
      return (
        "<h" +
        level +
        at.replace(/\s+id="[^"]*"/g, "") +
        ' id="' +
        id +
        '">' +
        inner +
        "</h" +
        level +
        ">"
      );
    },
  );
  const text = sanitize(html, { allowedTags: [], allowedAttributes: {} })
    .replace(/\s+/g, " ")
    .trim();
  const assets = [
    ...new Set(
      [...html.matchAll(/<img[^>]+src="([^"]+)"/gi)]
        .map((x) => x[1])
        .filter((x) => x.startsWith(base + "/media/")),
    ),
  ];
  const originalPdf = m.archive?.replace(/\.html$/i, ".pdf");
  const originalPdfFile = originalPdf && path.join("public/archive", originalPdf);
  catalog.push({
    ...m,
    originalPdf: originalPdfFile && originalPdf.endsWith(".pdf") &&
      fs.existsSync(originalPdfFile) && fs.statSync(originalPdfFile).size > 0
      ? originalPdf : undefined,
    html,
    text,
    headings,
    assets,
    markdown: scienceMarkdown(content, m, base),
    source: fs.readFileSync(path.join(dir, file), "utf8").replace(content, () => scienceMarkdown(content, m, base)),
  });
}
fs.mkdirSync("generated", { recursive: true });
fs.writeFileSync("generated/catalog.json", JSON.stringify(catalog));
fs.writeFileSync(
  "public/search-index.json",
  JSON.stringify(catalog.map(({ html, markdown, source, ...rest }) => rest)),
);
console.log("Prepared " + catalog.length + " chapters");
