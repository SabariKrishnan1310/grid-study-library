import test from "node:test";
import assert from "node:assert/strict";
import { marked } from "marked";
import { protectMath } from "../scripts/math.mjs";

const render = (source) => {
  const math = protectMath(source);
  return math.restore(marked.parse(math.source));
};

test("renders all delimiter types and preserves accessible MathML", () => {
  for (const source of [
    String.raw`$P=4a$`,
    String.raw`\(P=4a\)`,
    String.raw`$$\frac{a}{b}$$`,
    String.raw`\[\sqrt{x}\]`,
  ]) {
    const html = render(source);
    assert.match(html, /class="katex"/);
    assert.match(html, /<math /);
    assert.doesNotMatch(html, /math-error/);
  }
});

test("handles imported doubled escapes, alignments and chemistry", () => {
  const legacy = String.raw`\\(\\frac{a}{b}\\)`;
  assert.match(render(legacy), /class="mfrac"/);
  for (const source of [
    String.raw`\[\begin{aligned}a&=b\\c&=d\end{aligned}\]`,
    String.raw`$\ce{H2O + CO2 -> H2CO3}$`,
    String.raw`$F=ma,\quad v=\frac{d}{t}$`,
  ])
    assert.doesNotMatch(render(source), /math-error/);
});

test("leaves code, HTML attributes and currency alone", () => {
  const source =
    'Code: `$not_math$`\n\n```tex\n\\(x\\)\n```\n\n<a href="/price/$5">Price</a> costs $5 and $10.';
  const html = render(source);
  assert.match(html, /\$not_math\$/);
  assert.match(html, /href="\/price\/\$5"/);
  assert.doesNotMatch(html, /class="katex"/);
});

test("escapes invalid math and supports re-rendering accumulated chunks", () => {
  assert.match(render(String.raw`$\unknowncommand{<script>}$`), /math-error/);
  const chunks = ["Text ", "\\(", "\\frac{1", "}{2}", "\\)"];
  assert.match(render(chunks.join("")), /class="mfrac"/);
  assert.doesNotMatch(render(chunks.slice(0, 3).join("")), /class="katex"/);
});

test("restores imported subscripts and preserves source references as prose", () => {
  const slash = String.fromCharCode(92);
  const legacy = slash.repeat(2) + "(P" + slash + "_{sector}=2r" + slash.repeat(2) + ")";
  assert.match(render(legacy), /<msub>/);
  const reference = render(slash + "[N5 §§5.1–5.3; old NCERT Ch.10" + slash + "]");
  assert.match(reference, /\[N5 §§5.1–5.3; old NCERT Ch.10\]/);
  assert.doesNotMatch(reference, /class="katex"/);
});

test("preserves adjacent bold spans while repairing imported label spacing", async () => {
  const { normalizeImportedMarkdown } = await import("../scripts/markdown.mjs");
  const source =
    "**Special case:** A square has **l = w = a**; hence **P = 4a**.\n\n**Perimeter**Length";
  const html = render(normalizeImportedMarkdown(source));
  assert.match(html, /<strong>l = w = a<\/strong>/);
  assert.match(html, /<strong>P = 4a<\/strong>/);
  assert.match(html, /<strong>Perimeter<\/strong> Length/);
  assert.doesNotMatch(html, /\*\*/);
});
