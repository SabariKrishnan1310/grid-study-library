# GRID academic review report

## Scope and current result

The generated [progress summary](../../../reports/academic-excellence/progress-summary.json)
contains the current inventory, subject and edition counts, and the status of
each quality dimension. The [coverage matrix](../../../reports/academic-excellence/coverage-matrix.jsonl)
records the scope and version hash for each resource. The complete
[inventory](../../../reports/academic-excellence/inventory.jsonl) contains
individual dimension records and links to the review evidence.

A partial source comparison establishes the selected claims recorded in its
ledger. It does not establish complete syllabus coverage, independent
verification or a 100/100 score. The release gate remains open until every
applicable dimension has version-matched evidence and independent review.

## Evidence and limitations

| Area | Evidence | Scope |
| --- | --- | --- |
| Source reliability and syllabus | [Topic candidates](../../../reports/academic-excellence/syllabus-candidates.jsonl), [Source register](../../../reports/academic-excellence/source-register.jsonl), individual review ledgers | Declared references and scoped comparisons are recorded separately. The 328 topic rows use title overlap or portion-level candidates and remain unverified. Exact school editions and unspecified portions require confirmation. |
| Factual accuracy, depth and worked examples | [Review ledgers](./README.md), [probability review](./probability-review.md) | Selected corrections and examples are documented. Full claim-level verification remains pending. |
| Questions, answers and flashcards | [Question review coverage](../../../reports/academic-excellence/question-review-coverage.jsonl), [question checks](../../../reports/academic-excellence/question-checks.jsonl) | Hash-matched review and structural validation cover the current bank. Flashcard eligibility does not establish retention or answer quality. |
| Sample papers | [Paper coverage](../../../reports/academic-excellence/paper-review-coverage.json) | Question membership and marks are checked. School marking alignment remains pending. |
| Diagrams | [Asset checks](../../../reports/academic-excellence/diagram-assets.jsonl), [resource checks](../../../reports/academic-excellence/diagram-resources.jsonl) | Asset hashes, SVG validity and alternative text are checked. Scientific and historical accuracy need subject review. |
| LaTeX and formatting | [Rendered math](../../../reports/academic-excellence/rendered-math.jsonl) | Catalogue checks detect exposed notation and rendering errors. Visual inspection remains necessary for unusual layouts. |
| PDF, HTML and Markdown | [Export checks](../../../reports/academic-excellence/export-checks.jsonl) | Parsing, file hashes and raster checks record tested output. Original PDF-only files are preserved. Visual fidelity requires review. |
| Browser and offline | [Browser evidence](../../../reports/academic-excellence/), [offline checks](../../../reports/academic-excellence/offline-batch-2.json) | Results apply to their recorded build and route matrix. Historical passes do not certify the current full build. |
| Accessibility | Browser matrix and targeted interaction tests | Automated checks cover selected issues. Manual screen-reader, zoom and device testing remain pending. |
| Language and uncertainty | [Kannada R3 review](./kannada-r3-ledger.json) | The exact R3 title and poem scope require the original school list or a teacher confirmation. |

## Reproduction

Run the commands in [the review guide](./README.md) from the repository root.
Regenerate the inventory and progress report after changing content. The
academic gate must be run separately and is expected to fail while any
mandatory evidence is missing.

The review files contain pointers to private school material. The underlying
private archive is excluded from the public repository and must be supplied
locally by an authorised reviewer.
