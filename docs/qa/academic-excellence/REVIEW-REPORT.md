# GRID academic review report

## Current evidence

The [progress summary](../../../reports/academic-excellence/progress-summary.json)
and [coverage matrix](../../../reports/academic-excellence/coverage-matrix.jsonl)
provide resource-level counts and evidence scope. The
[inventory](../../../reports/academic-excellence/inventory.jsonl) binds each
resource to its content hash and records individual quality dimensions.

| Area | Evidence | Scope |
| --- | --- | --- |
| Sources and syllabus | [Source register](../../../reports/academic-excellence/source-register.jsonl), [topic candidates](../../../reports/academic-excellence/syllabus-candidates.jsonl), scoped ledgers | Title and portion matches are candidates. School-specific editions and unspecified handout tasks remain open. |
| Accuracy and depth | [Review ledgers](./README.md), [claim coverage](../../../reports/academic-excellence/claim-coverage.jsonl) | Selected claims and worked examples were compared. Complete independent review remains pending. |
| Questions and answers | [Question review coverage](../../../reports/academic-excellence/question-review-coverage.jsonl), [question checks](../../../reports/academic-excellence/question-checks.jsonl) | Hash matching and structural checks establish traceability. The evidence varies by question. |
| Sample papers | [Paper coverage](../../../reports/academic-excellence/paper-review-coverage.json), [sample audit](../sample-paper-audit.md) | Eight short practice papers were checked for marks and selections. School marking validation remains open. |
| Flashcards and exams | [Practice audit](../flashcard-practice-audit.md) | Explicit scope mapping, card choices and scheduling were corrected. The exact class map tasks remain unspecified. |
| Diagrams | [Asset checks](../../../reports/academic-excellence/diagram-assets.jsonl), [resource checks](../../../reports/academic-excellence/diagram-resources.jsonl) | Structural checks and selected subject reviews are recorded. Every figure still needs full independent verification. |
| LaTeX and formatting | [Rendered math](../../../reports/academic-excellence/rendered-math.jsonl) | Automated parsing and rendering checks cover the catalogue. Unusual layouts require visual inspection. |
| PDF, HTML and Markdown | [Export checks](../../../reports/academic-excellence/export-checks.jsonl) | Hashes, parsing and raster checks record the tested output. Visual fidelity and academic accuracy require review. |
| Browser and offline | [Verification reports](../../../reports/academic-excellence/) | Each matrix applies to its recorded build and viewport. Manual assistive-technology and physical-device testing remain open. |

## Reproduction and publication

Run the commands in [the review guide](./README.md) from the repository root.
Regenerate the inventory after source changes. Run the academic gate separately
from the normal build. It is expected to fail while evidence is incomplete.

Private school attachments are excluded from the public repository. An
authorised reviewer needs the original school materials to resolve school
edition and marking questions. The public source links support selected
comparisons. A 100/100 score requires evidence for every applicable dimension
and an independent review of the exact source version.

See [status](./STATUS.md) for current limitations and publication readiness.
