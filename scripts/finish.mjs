import fs from "node:fs";
import path from "node:path";
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
function walk(dir) {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((e) =>
      e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)],
    );
}
const files = walk("out/_next/static").map(
  (f) => base + "/" + f.slice(4).replaceAll("\\", "/"),
);
const routes = [
  "/",
  "/library/",
  "/exams/",
  "/appearance/",
  "/offline/",
  "/search-index.json",
];
fs.writeFileSync(
  "out/precache.json",
  JSON.stringify([...files, ...routes.map((r) => base + r)]),
);
console.log("Prepared offline shell with " + files.length + " assets");
