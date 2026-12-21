import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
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
const version = createHash("sha256")
  .update(JSON.stringify(files))
  .digest("hex")
  .slice(0, 16);
const worker = fs
  .readFileSync("out/sw.js", "utf8")
  .replace("__GRID_VERSION__", version);
fs.writeFileSync("out/sw.js", worker);
console.log("Prepared offline shell with " + files.length + " assets");
