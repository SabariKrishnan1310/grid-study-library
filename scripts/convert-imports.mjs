import fs from "node:fs";
import vm from "node:vm";
import matter from "gray-matter";
import Turndown from "turndown";
const td = new Turndown({ headingStyle: "atx", bulletListMarker: "-" });
td.keep(["svg", "figure", "table", "math", "details", "aside"]);
td.addRule("styled-block", {
  filter: (n) =>
    n.nodeName === "DIV" &&
    /\b(grid2|grid3|flow|formula|calc|example|note|examples|pair)\b/.test(
      n.className,
    ),
  replacement: (_, n) => "\n\n" + n.outerHTML + "\n\n",
});
td.remove(["script", "style", "button", "nav"]);
for (const file of fs
  .readdirSync("content/chapters")
  .filter((x) => x.endsWith(".md"))) {
  const f = "content/chapters/" + file;
  const { data, content } = matter(fs.readFileSync(f, "utf8"));
  if (!data.archive?.endsWith(".html") || data.converted) continue;
  let body = td.turndown(content);
  if (
    file === "english-grammar-300-practice.md" ||
    file === "reported-speech-flashcards.md"
  ) {
    const original = fs.readFileSync("public/archive/" + data.archive, "utf8");
    const script = [
      ...original.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi),
    ]
      .map((m) => m[1])
      .sort((a, b) => b.length - a.length)[0];
    if (script) {
      let snippet, expression;
      if (file.startsWith("english")) {
        const end = script.indexOf("const decks=");
        if (end < 0) throw Error("Deck not found");
        snippet = script.slice(0, script.indexOf("\n", end));
        expression = "decks.flat()";
      } else {
        const end = script.indexOf("const $=");
        snippet = script.slice(0, end);
        expression = "cards";
      }
      const entries = vm.runInNewContext(
        snippet + "\n;" + expression,
        {},
        { timeout: 2000 },
      );
      body +=
        "\n\n## Practice questions\n\n" +
        Array.from(
          entries,
          (x, i) =>
            "### " +
            (i + 1) +
            ". " +
            (x.skill || x.kind || "Practice") +
            "\n\n" +
            x.q +
            "\n\n<details><summary>Show answer</summary><p>" +
            String(x.a).replaceAll("&", "&amp;").replaceAll("<", "&lt;") +
            "</p></details>",
        ).join("\n\n");
    }
  }
  data.converted = true;
  fs.writeFileSync(f, matter.stringify(body, data));
}
