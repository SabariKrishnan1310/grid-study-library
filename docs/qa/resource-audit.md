# Resource audit

Run `node scripts/content/audit-resources.mjs > /tmp/grid-resource-audit.json`
from the repository root. The command exits nonzero for structural errors.

The audit scans every Markdown file in `content/chapters`, checks required
metadata and duplicate IDs, unresolved placeholders, image alt text and local
image existence, and runs the production math protection and KaTeX renderer
on every resource. It flags legacy doubled math escapes for review.

At the January 2027 review, 647 resources passed these checks with zero
errors. Four mathematics files contain legacy doubled escapes supported by
the renderer. The report lists them individually.

## Limits

This is a structural and rendering audit. It does not establish factual
accuracy, source fidelity, syllabus completeness, pedagogical quality, visual
legibility, or correctness of every worked solution. Those require comparison
with the relevant textbook and examination portions and visual review of
individual pages and printed editions.
