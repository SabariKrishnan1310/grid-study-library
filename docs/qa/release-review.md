# GRID study experience review

## Verification

The production static export was checked in Chromium at 390 and 1440 pixels.
All 647 chapter resources passed at both widths, for 1,294 page checks.
The checks covered HTTP responses, console errors and warnings, uncaught
exceptions, failed requests, document overflow, image decoding and math errors.
The first sweep found two mobile overflows in AI Python notes. Long code lines
now scroll within their own containers. The complete rerun passed.

The interaction suite passed after updating the empty-state assertion and
generating the local math fixture. It covers search recovery, offline reading,
theme imports, homepage settings, exam packs, math, subject navigation,
bookmarks, focus mode and not-found recovery. The study board browser tests
also passed at mobile and desktop widths.

The 37 Node tests and OmniStudio tests passed. The print audit verified
28 preserved original PDFs and checked two practice editions for complete
printed answers. A focused academic review covered 11 science and 13
mathematics lesson records, corrected three wording issues and added an
answered misconception checkpoint to each of the 24 academic editions.

## Scope and limitations

The structural audit covers all 647 resources. The focused academic review
used the existing lesson source records. Independent line-by-line comparison
of every resource with its textbook and syllabus remains outstanding.
The browser matrix checks two viewport widths in Chromium, rather than every
device, browser or assistive technology.

## Reproduce

Build with `npm run build`. Serve the exported `out` directory and run
`GRID_TEST_URL=http://127.0.0.1:18766 npm run qa:resources` with Chromium
installed. Set `CHROME_PATH` if the browser is elsewhere. Run
`npm run content:audit`, `node --test tests/*.test.mjs`,
`npm run test:omnistudio` and `npm run test:print` for the remaining checks.
