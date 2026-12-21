# GRID Study Library

A static study library with a responsive reader, search, themes, exam collections, editorial exports and offline downloads.

## Local development

Use Node.js 22 or later.

```sh
npm ci
npx playwright-core install chromium
npm run dev
```

For a production build, install Chromium and run `npm run build`. Set `CHROME_PATH` to use an existing Chromium executable. The build writes the static site to `out/`. Serve it with a local HTTP server to exercise offline features.

## Add a chapter

Add a Markdown file under `content/chapters/` with front matter containing `id`, `title`, `grade`, `board`, `subject` and `chapter`. IDs must be unique lowercase slugs. Put images in `public/media/` and refer to them with `__GRID_BASE__/media/file.svg` so repository paths work on GitHub Pages. Optional HTML and SVG are sanitized during the build.

Run `npm run content:check` to validate metadata. The build generates the chapter pages, search index and downloads. Official exam lists live in `content/exams/` and are currently imported through `lib/catalog.ts`. Add new lists to that module.

## Customize

Open Appearance Studio to save personal themes. The homepage editor at `/studio/` exports settings for `content/home.json`. Apply the exported file in the repository and publish the change.

## Publish

Enable GitHub Pages with GitHub Actions as its source. Push to `main` to run the build and deploy workflow. The workflow reads the Pages base path automatically. Roll back by reverting the relevant commit and pushing it.

## Migration

`content/migration-ledger.json` records imported source files. Original files are retained in `public/archive/`. Some PDF only resources use extracted text for reading and retain their original PDF for the original layout. Review inferred metadata and complex diagrams against the source before relying on them for an exam.

## Project structure

| Directory         | Responsibility                                               |
| ----------------- | ------------------------------------------------------------ |
| `app/`            | Static routes, page layouts and shared styles                |
| `components/`     | Reader, navigation, search and interactive studios           |
| `lib/`            | Chapter grouping, theme definitions and shared types         |
| `content/`        | Markdown chapters, homepage settings and official exam lists |
| `scripts/`        | Content preparation, PDF generation and static export        |
| `public/archive/` | Original source documents, including editorial PDFs          |

## Review changes

Run `npm run format:check` to check source formatting and `npm run typecheck` to check TypeScript. Run `npm run build` before publishing to validate content preparation, PDF generation and the static export.

Theme application lives in `lib/apply-theme.ts`. The reader's print action opens the generated download. When an original PDF exists in the archive with the matching basename, the build copies it unchanged. HTML-only sources are rendered using their own print styles.

## Quality checks

Run `npm run test:math` for Markdown and LaTeX regression tests, and `npm run typecheck` for TypeScript. Build the static site with `npm run build:site`, then run the browser suite.

```sh
node tests/run-qa.mjs
node tests/coverage-report.mjs
```

The runner starts a local server, creates the local-only math fixture, and runs the state, interaction, reader and route checks. These checks use Chromium through Playwright. Set `CHROME_PATH` if Chromium is not at `/usr/bin/chromium` and `GRID_QA_PORT` to change the runner's port. Individual checks can also target an existing server through `GRID_TEST_URL`. Results are written to `reports/`. The route sweep covers all generated chapter pages at five widths in both color schemes and can take several minutes.

Run `npm run test:print` after `npm run build` to verify original PDF files and complete practice editions. When `pdftotext` is available, the check also verifies the number of printed answers. Interactive HTML archives use a complete editorial print edition.

PDF-only resources retain their original page images and expandable text transcripts in the reader. After replacing an archived PDF, run `python3 scripts/render-pdf-pages.py` to refresh the images and their dimensions. This requires Poppler and Pillow. Run `node --test tests/math.test.mjs tests/imports.test.mjs tests/pdf-pages.test.mjs` after preparing the content.

## Social previews

Page titles, canonical URLs, Open Graph tags and Twitter card metadata are defined in `lib/metadata.ts`. Chapter pages supply their own titles and descriptions. The shared image lives at `public/grid-share.png` and its editable source is `scripts/social-card.html`.

To regenerate the image after editing the source, run `npm run social:card` with Chromium installed. Set `CHROME_PATH` if needed. The static build also publishes a sitemap and robots file. Messaging apps may cache link previews and decide how to display them.
