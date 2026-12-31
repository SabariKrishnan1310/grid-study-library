# GRID content production

Use one directory per chapter under `content/editions/<id>/`. Each contains
`manifest.json`, `academic.md`, `revision.md`, and `recall.md`.

The manifest contains an id, title, subject, grade, board, chapter, exam
membership and a sources array. Each source includes a reference and, where
verified, edition, page range, URL and access date. Record the scope of each
exam separately when portions differ.

Run `node scripts/content/validate-editions.mjs` to check the minimum
structure. A passing structural check does not establish academic accuracy.
Review syllabus coverage and answers, rendered print output, and examination
readiness independently. Record evidence of each pass in the chapter ledger.

The Poetry Studio currently includes an original GRID practice poem. Add
further poems only with appropriate publication rights. Keep device annotations
and explanations original and verify each interpretation against the text.

To publish reviewed editions into the existing library, run
`node scripts/content/validate-editions.mjs`, then
`node scripts/content/publish-editions.mjs` for a preview. Add `--write` to
create new Markdown files in `content/chapters/`. Existing files are protected
by exclusive creation. Run `npm run content:check` and the production build
afterward. Review source references and rendered PDFs before release.

Run `npm run content:coverage` after preparing the catalog to inspect the
available edition labels for each chapter group. This inventory measures
resource presence. It does not certify syllabus coverage or academic quality.
The Mixtures Recall Edition is an initial example derived from the existing
GRID notes and revision resource.
