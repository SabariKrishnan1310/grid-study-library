# Expanded examination editions

The Grade IX examination lists link to three editions of each reviewed guide where available. Academic editions contain explanations, worked examples and visual models. Revision editions retain the main methods and examples. Recall editions provide short retrieval prompts and checklists.

## Source workflow

The structured lesson files and generators live in `scripts/content/`. Review the source scope, explanations, examples and answers before publishing. The generators create edition manifests, Markdown, original SVG study models and practice questions.

```bash
python3 scripts/content/generate-language-editions.py
python3 scripts/content/generate-grammar-editions.py
python3 scripts/content/generate-supplement-editions.py
```

The generators update source files and assets. The publisher protects existing chapter files from overwrites. To review generated output, copy the intended edition directories into a temporary source directory, then run the publisher against an empty destination.

```bash
GRID_EDITION_ROOT=/path/to/reviewed-editions GRID_EDITION_DEST=/path/to/empty-output node scripts/content/publish-editions.mjs --write
npm run content:check
node --test tests/*.test.mjs
npm run test:omnistudio
```

Review the output and deliberately replace only the intended chapter files. Build with the deployment base path and run the browser checks against the resulting static site. The expanded coverage test uses `GRID_TEST_URL` to select its preview server.

School-specific worksheets, numbered vocabulary lists and bridge-course texts require the actual school material for exact question and passage matching. The guides provide general methods where those materials were unavailable.
