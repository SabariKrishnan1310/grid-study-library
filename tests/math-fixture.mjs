// Generate a local-only browser fixture using the production Markdown pipeline.
import fs from "node:fs";
import { marked } from "marked";
import { protectMath } from "../scripts/math.mjs";
import { standaloneMathCSS } from "../scripts/math-style.mjs";

const cases = [
  String.raw`Inline $P=4a$ and \(F=ma\).`,
  String.raw`Display $$\frac{a+b}{2}$$ and \[\sqrt{x^2+y^2}\].`,
  String.raw`\[\begin{aligned} E &= mc^2 \\ F &= ma \end{aligned}\]`,
  String.raw`Chemistry $\ce{2H2 + O2 -> 2H2O}$ and physics $v=\frac{d}{t}$.`,
  String.raw`Imported \\(\\frac{a}{b}\\).`,
  "Literal code: `\\(x\\)` and input text stays editable.",
];
const render = (source) => {
  const math = protectMath(source);
  return math.restore(marked.parse(math.source));
};
const chunks = [
  "",
  "Streaming ",
  "Streaming \\(",
  "Streaming \\(\\frac{1",
  "Streaming \\(\\frac{1}{2}\\)",
];
const snapshots = chunks.map(render);
const payload = JSON.stringify(snapshots).replaceAll("<", "\\u003c");
fs.writeFileSync(
  "out/qa-math.html",
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>GRID math QA fixture</title><style>
${standaloneMathCSS()}
body{font:18px/1.6 system-ui;background:#142034;color:#eef5ff;padding:24px;max-width:760px;margin:auto}
.grid-math{display:inline-block;max-width:100%;overflow-x:auto;overflow-y:hidden;padding:.4em .08em;vertical-align:middle}.grid-math-display{display:block;overflow-x:auto}
button,input{font:inherit}section{margin:20px 0;border-bottom:1px solid #7186a5}
</style></head><body><main><h1>Math rendering fixture</h1>
${cases.map((source) => `<section>${render(source)}</section>`).join("")}
<section><h2>Streaming snapshots</h2><div id="stream"></div><button id="next">Next chunk</button></section>
<label>Plain input <input value="\\(x\\)"></label></main>
<script>const snapshots=${payload};let step=0;const output=document.getElementById("stream");function show(){output.innerHTML=snapshots[step];document.getElementById("next").disabled=step===snapshots.length-1}document.getElementById("next").onclick=()=>{step++;show()};show();</script>
</body></html>`,
);
console.log("Local math fixture written to out/qa-math.html");
