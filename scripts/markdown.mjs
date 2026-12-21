/** Repair spacing in legacy HTML-to-Markdown imports without changing source downloads. */
export function normalizeImportedMarkdown(source) {
  return source
    .replace(/^(?:Grade \d+|Class IX) · [^\n]+\n\s*/i, "")
    .replace(
      /\b(Opening scene|Core example|Edition|Instructions|Rule|Check|Record)(?=[A-Z][a-z])/g,
      "$1 · ",
    )
    .replace(/\*\*([^*\n]+)\*\*/g, (match, _label, offset, input) => {
      const next = input.slice(
        offset + match.length,
        offset + match.length + 2,
      );
      return match + (/^[\p{L}\p{N}]/u.test(next) ? " " : "");
    });
}
