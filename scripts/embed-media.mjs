import fs from "node:fs";
import path from "node:path";

const mime = {
  svg: "image/svg+xml", png: "image/png", jpg: "image/jpeg",
  jpeg: "image/jpeg", webp: "image/webp", gif: "image/gif",
};

// Make exported documents self-contained, including assets in subdirectories.
export function embedMedia(html, directory = "public/media") {
  const root = path.resolve(directory);
  return html.replace(/(src|href)="([^"]*\/media\/([^"?#]+))"/g, (match, attr, _src, name) => {
    let file;
    try { file = path.resolve(root, decodeURIComponent(name)); } catch { return match; }
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file)) return match;
    const type = mime[path.extname(file).slice(1).toLowerCase()];
    if (!type) return match;
    return attr + '="data:' + type + ';base64,' + fs.readFileSync(file).toString("base64") + '"';
  });
}
