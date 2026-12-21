import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import sanitize from "sanitize-html";
import { protectMath } from "./math.mjs";
import { decodeHTML } from "entities";
import { normalizeImportedMarkdown } from "./markdown.mjs";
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
  let html = math.restore(clean(marked.parse(math.source)));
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
  catalog.push({
    ...m,
    html,
    text,
    headings,
    assets,
    markdown: content,
    source: fs.readFileSync(path.join(dir, file), "utf8"),
  });
}
fs.mkdirSync("generated", { recursive: true });
fs.writeFileSync("generated/catalog.json", JSON.stringify(catalog));
fs.writeFileSync(
  "public/search-index.json",
  JSON.stringify(catalog.map(({ html, markdown, source, ...rest }) => rest)),
);
console.log("Prepared " + catalog.length + " chapters");
