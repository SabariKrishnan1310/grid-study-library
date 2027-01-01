# GRID Academic Excellence status

## Inventory and release gate

The current checkout contains 647 resources, 134 catalogue groups, 20 subject
categories, 386 practice questions, 28 grammar questions and 8 sample papers.
The generated inventory and progress summary are the authoritative counts.

No resource has a verified 100/100 scorecard. The academic release gate remains
open. The recorded partial comparisons cover selected claims and examples.
They do not establish complete independent verification. The claim ledger
currently records 17 reviewed units in four resources out of 9,009 units.

## Changes in the current review

- Expanded source-grounded mathematics, physics, chemistry, biology, history,
  geography, civics, economics, English, Hindi, Sanskrit and Kannada editions.
- Added worked employability examples and executable Python practice.
- Corrected sample-paper selection errors, question ambiguity, flashcard
  choices, due-card progression and examination scope filtering.
- Added credited source illustrations and mathematical diagrams, with scoped
  source ledgers and reproducible publishing scripts.

## Evidence and limitations

- `reports/academic-excellence/inventory.jsonl` and `coverage-matrix.jsonl`
  bind review scope to individual source hashes.
- `question-review-coverage.jsonl` matches all 386 question hashes to recorded
  review entries. The level of evidence varies. Hash matching alone does not
  establish correctness or complete syllabus coverage.
- `export-checks.jsonl` records file hashes, parsing and raster checks. The
  current batch checks 237 changed editions. Raster checks cannot establish
  academic correctness or exact visual fidelity.
- `claim-coverage.jsonl` records claim-level progress. The remaining units
  require comparison against appropriate sources and documented review.
- The official Karnataka source server timed out during a Kannada comparison.
  A publisher-marked third-party scan was used. The school’s exact edition
  and independent native-language review remain unconfirmed.
- The supplied examination notice refers to class handout map work without
  identifying every task. Exact coverage requires those handouts.
- School-specific advanced mathematics scope and marking expectations remain
  unconfirmed. General textbook sources support concepts, not those decisions.

## Technical verification

The production build, TypeScript check, 81 Node tests, OmniStudio tests,
question structure, diagram and rendered-math checks passed. A fresh full
browser matrix and offline checks are tracked separately by build fingerprint.
Earlier browser matrices apply only to their recorded builds.

The academic gate is intentionally separate from the site build. It fails
until every applicable dimension has current 100-point evidence, claim-level
review and independent review. The review branch may be shared for review.
Production deployment remains pending that gate.
