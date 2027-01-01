# GRID Academic Excellence status

## Scope and scoring

The current inventory contains 647 resources in 134 catalogue groups across
20 subject categories, 381 practice questions, 28 grammar questions and 8
sample papers. The inventory is generated from the checkout.

All 647 resources have a **scoped partial source comparison**. This records
selected comparisons and does not establish that every claim, diagram,
exercise or edition has been independently verified. No resource currently has
a verified 100/100 scorecard. The academic release gate remains open.

The Kannada R3 titles remain uncertain in the supplied transcription. The
consolidated social-science map was visually compared with school assignments
171 and 053. Its original PDF remains unchanged, and the reader now includes a
text key and a warning that routes are schematic.

## Evidence

- `reports/academic-excellence/inventory.jsonl` records resource hashes,
  review scope, dimensions and unassigned scores.
- The three `*-ledger.json` files record the precise scope of source comparisons.
  A changed source hash invalidates the review.
- `source-register.jsonl` separates declared references from review references.
- `question-review-coverage.jsonl` binds question review records to current
  question hashes. Structural validity and scoped review do not prove every
  answer or distractor is correct.
- `diagram-assets.jsonl` and `diagram-resources.jsonl` document structural
  checks. Scientific accuracy needs independent review.
- `rendered-math.jsonl` checks rendered catalogue HTML for visible TeX and
  rendering errors, excluding code and math markup.
- `export-checks.jsonl` records SHA-256 hashes of the tested Markdown, HTML and
  PDF downloads, PDF parsing and page rasterisation. Five original PDF-only
  resources were preserved byte for byte. Raster checks detect blank pages;
  they do not establish visual or academic correctness.

## Current review batch

Recent batches expanded English grammar and prose, AI mathematics, project
cycle, data literacy, generative AI and Python, biology, chemistry, probability,
history and geography. The revised guides distinguish academic, revision and
recall purposes. Licensed science illustrations are credited in the source
files. Probability includes an interactive fair-die simulation.

The review also corrected a literary attribution, distinguished the Nobel
citation from what the Beehive chapter explicitly states, and preserved the
uncertainty in the Kannada R3 transcription. Scoped question reviews cover the
current 381 questions. These reviews do not establish independent school
marking validation.

Focused browser, offline and export evidence is recorded in the numbered batch
files. The latest batch source hashes are in `batch-3-source-hashes.json`.
The historical full-library matrix below applies to its original build.
A fresh full-library sweep is still required before release.

See [the review report](./REVIEW-REPORT.md) and the generated
`coverage-matrix.jsonl` and `progress-summary.json` for individual scope.

## Verification performed on the earlier full-library build

The final production static build, TypeScript check, 55 Node regression tests
and 9 OmniStudio tests passed. The final interaction suite passed 12 cases,
the state suite passed 72 cases, and the print suite passed. The six corrected
R3 exports were rechecked against the final build.

The full browser matrix passed 6,640 combinations covering 664 routes,
five widths (320, 390, 768, 1024 and 1440), and both light and dark schemes.
It reported zero automated failures. The matrix and its fingerprint are in
`reports/academic-excellence/browser-matrix.jsonl` and its metadata file.
Run `node tests/summarize-academic-evidence.mjs` to validate coverage.
Browser automation covers console, network, layout, math, images, outline and
automated accessibility checks. Manual assistive-technology and academic
reviews remain necessary.

The original Chromium sweep exhausted its browser session. The runner now
recycles browsers in bounded batches and the final sweep completed. Earlier
source reviews also uncovered a Hindi R3 syllabus mismatch and an ambiguous
Kannada title. Hindi was corrected to the supplied topics, and the Kannada
edition explicitly flags the uncertainty.

## Release status

The academic gate is open. Do not describe the library as academically
certified or assign 100/100 until version-matched evidence and independent
review exist for every applicable dimension. A site build and automated
accessibility pass cannot establish academic completeness.
