import katex from "katex";
import "katex/contrib/mhchem";

const escapeHtml = (text) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

/**
 * Protect math before Markdown consumes backslashes or underscores. Render only
 * after sanitising the surrounding HTML. Code spans, fences and tag attributes
 * remain literal. Some imported notes use doubled LaTeX backslashes.
 */
export function protectMath(source) {
  const expressions = [];
  let output = "";
  let i = 0;
  const slash = "\\";
  const marker = "GRIDMATHPLACEHOLDER";
  if (source.includes(marker))
    throw Error("Reserved math placeholder in source");
  while (i < source.length) {
    if (source[i] === "\x60") {
      let end = i;
      while (source[end] === "\x60") end++;
      const fence = source.slice(i, end);
      const close = source.indexOf(fence, end);
      if (close !== -1) {
        output += source.slice(i, close + fence.length);
        i = close + fence.length;
        continue;
      }
    }
    if (source[i] === "<") {
      const tag = source.slice(i).match(/^<\/?[A-Za-z][^>]*>/);
      if (tag) {
        output += tag[0];
        i += tag[0].length;
        continue;
      }
    }
    let open = "",
      close = "",
      display = false,
      legacy = false;
    if (source.startsWith("$$", i)) {
      open = close = "$$";
      display = true;
    } else if (
      source[i] === "$" &&
      !/\s/.test(source[i + 1] || "") &&
      source[i + 1]
    ) {
      open = close = "$";
    } else if (source[i] === slash) {
      const count = source[i + 1] === slash ? 2 : 1;
      const bracket = source[i + count];
      if (bracket === "(" || bracket === "[") {
        open = slash.repeat(count) + bracket;
        close = slash.repeat(count) + (bracket === "(" ? ")" : "]");
        display = bracket === "[";
        legacy = count === 2;
      } else if (source[i + 1] === "$") {
        output += source.slice(i, i + 2);
        i += 2;
        continue;
      }
    }
    if (open) {
      let end = source.indexOf(close, i + open.length);
      while (
        end !== -1 &&
        close === "$" &&
        (source[end - 1] === slash ||
          /\s/.test(source[end - 1] || "") ||
          source[end + 1] === "$")
      ) {
        end = source.indexOf(close, end + 1);
      }
      if (
        end !== -1 &&
        (display || !source.slice(i + open.length, end).includes("\n"))
      ) {
        let tex = source.slice(i + open.length, end);
        // Imported Markdown also escapes brackets around source labels.
        if (display && /^\s*(?:N\d+\b|Old (?:NCERT|Ch\.)).*?(?:§|NCERT|Ch\.|EOC)/i.test(tex)) {
          output += "[" + tex + "]";
          i = end + close.length;
          continue;
        }
        if (legacy) {
          tex = tex.replaceAll(slash.repeat(2), slash)
            .replace(/\\_(?=[{A-Za-z0-9])/g, "_");
        }
        const token = marker + expressions.length + "END";
        expressions.push({ tex, display });
        output += token;
        i = end + close.length;
        continue;
      }
    }
    output += source[i++];
  }
  return {
    source: output,
    restore(html) {
      return html.replace(/GRIDMATHPLACEHOLDER(\d+)END/g, (token, index) => {
        const expression = expressions[Number(index)];
        if (!expression) return token;
        try {
          const rendered = katex.renderToString(expression.tex, {
            displayMode: expression.display,
            throwOnError: true,
            trust: false,
            strict: "ignore",
            output: "htmlAndMathml",
          });
          return (
            '<span class="grid-math' +
            (expression.display ? " grid-math-display" : "") +
            '">' +
            rendered +
            "</span>"
          );
        } catch {
          return (
            '<code class="math-error" title="Equation could not be rendered">' +
            escapeHtml(expression.tex) +
            "</code>"
          );
        }
      });
    },
    expressions,
  };
}
