# Academic excellence review

The master specification and executable goal are in
[`docs/academic-excellence`](../../academic-excellence/). The generated inventory,
source register, question checks and diagram checks live under
`reports/academic-excellence/`.

## Reproduce the checks

```bash
npm run content:check
npm run qa:academic:inventory
node scripts/content/report-academic-progress.mjs
node scripts/content/report-syllabus-candidates.mjs
node scripts/content/report-claim-coverage.mjs
node scripts/content/review-packet.mjs --summary
# Inspect one resource’s unverified review units
node scripts/content/review-packet.mjs grade-9-maths-probability-reviewed-grid-academic
npm run qa:academic:questions
python3 scripts/content/audit-diagrams.py
npm run qa:academic:gate
```

The last command intentionally fails until every resource has a complete,
version-matched scorecard. A successful build or a passing structural check does
not establish factual accuracy. The reviewer ledgers record the specific scope
of partial comparisons and the SHA-256 of the exact Markdown reviewed.

## Completing a scorecard

Partial evidence can be recorded with `status: "partial"`, `score: null` and evidence references. The inventory also derives partial source-verification evidence from the scoped review ledgers.

Record reviewed entries in `verified-scorecards.json`. Each entry needs
`resourceId`, `sha256`, `dimensions`, `criticalIssues` and
`independentReview`. For certification, each evidence reference must identify a repository-relative file and its SHA-256 as `path/to/report.md#sha256=<64 lowercase hex digits>`. The gate checks the file and hash. Use the same form for independent review evidence.

For each applicable dimension, record
`status: "verified"`, `score: 100` and an array of evidence references.
For a genuinely inapplicable dimension, record
`status: "not-applicable"` and a specific reason. Independent review requires
its own status and evidence. Preserve unresolved defects and never substitute
an automated pass for source comparison.

Regenerate the inventory after editing scorecards or content. A changed content
hash invalidates the corresponding scorecard. Review linked questions, diagrams,
editions and exports again when their inputs change.

## Technical verification

The browser matrix expects a served static build. Set `GRID_TEST_URL` to its
root and optionally set `CHROME_PATH`, `GRID_QA_WORKERS`,
`GRID_QA_WIDTHS`, `GRID_QA_SCHEMES` and `GRID_QA_OUTPUT`.
`GRID_QA_ROUTE_FILTER` is available for focused regression runs. A filtered
run does not satisfy the complete matrix.

PDF checks require Poppler's `pdfinfo`, `pdftotext` and, for raster checks,
`pdftoppm`. Run `scripts/content/audit-exports.py --help` for the paths to
the generated downloads, catalogue and archive. Raster and text checks detect
technical defects and still require human visual review of diagrams and pages.

Private source archives remain outside this repository. The public source
register contains declared references only.

Review packets divide Markdown into sections, paragraphs, lists, tables, code and HTML units. Each unit has a content hash and starts unverified. A unit may contain multiple factual claims, so packet generation alone does not establish claim accuracy.

Claim certification is recorded in `claim-reviews.json`. Each resource record
contains its source hash and a list of units with index, unit hash, verified
status, `allClaimsChecked: true`, and versioned evidence references. The release
gate requires all units to be reviewed against their sources. A unit may contain
multiple claims, and the reviewer must check each one.
