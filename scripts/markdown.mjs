/** Repair spacing in legacy HTML-to-Markdown imports without changing source downloads. */
export function normalizeImportedMarkdown(source) {
  return source
    .replace(/^Grade \d+ · [^\n]+\n\s*/, "")
    .replace(/\*\*([^*\n]+)\*\*/g, (match, _label, offset, input) => {
      const next = input.slice(
        offset + match.length,
        offset + match.length + 2,
      );
      return match + (/^[\p{L}\p{N}]/u.test(next) ? " " : "");
    });
}
