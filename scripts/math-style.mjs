import fs from "node:fs";
import path from "node:path";

/** Embed WOFF2 fonts for standalone HTML exports and Chromium print output. */
export function standaloneMathCSS() {
  const root = path.resolve("node_modules/katex/dist");
  let css = fs.readFileSync(path.join(root, "katex.min.css"), "utf8");
  return css.replace(
    /src:url\((fonts\/[^)]+\.woff2)\) format\("woff2"\)[^;}]*/g,
    (_, font) => {
      const data = fs.readFileSync(path.join(root, font)).toString("base64");
      return `src:url(data:font/woff2;base64,${data}) format("woff2")`;
    },
  );
}
