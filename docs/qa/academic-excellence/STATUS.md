# GRID Academic Excellence status

## Scope and scoring

The current inventory contains 647 resources in 134 catalogue groups across
20 subject categories, 379 practice questions, 28 grammar questions and 8
sample papers. The inventory is generated from the checkout.

643 resources have a **scoped partial source comparison**. This count records
some comparison work for each resource and does not establish that every claim,
diagram, exercise or edition has been independently verified. Four resources
still need a source comparison. No resource currently has a verified 100/100
scorecard. The academic release gate therefore fails intentionally.

The four pending resources are the three Kannada R3 editions and the
consolidated social-science map PDF. The Kannada annual portion contains an
ambiguous poem title in the pasted text. Obtain the original title page and
lesson text before certifying those editions. The map's locations and routes
need a source-by-source visual comparison.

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

The latest batch expands 29 resources covering English grammar and AI
mathematics, project cycle, data literacy, generative AI and Python.
The academic comparisons remain scoped. The AI mathematics and generative
families received a second review, and corrections were incorporated.
The Python study programs were executed against their documented outputs.
The project and data question keys and rubrics were checked against the
revised scenarios.

The current build regenerated the 29 changed Markdown, HTML and PDF
downloads. Their PDF parsing and raster checks passed. Offline download and
disconnected reading passed for all 29 changed chapters. The changed-route
browser matrix is recorded in `browser-changed-matrix.jsonl` and its metadata.
The earlier full matrix below describes its original build and is historical
evidence. A fresh full-library sweep is still required before release.

The academic gate remains open. The current inventory has 643 scoped partial
reviews and zero fully verified 100/100 scorecards. The changed-resource
browser and export checks do not establish full academic certification.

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
