# QA findings and repairs

| Severity | Area and reproduction | Repair |
| --- | --- | --- |
| P1 | Open the Measuring Space exam sheet and read the Square formula. Imported doubled backslashes appeared as literal delimiters. | Protect math before Markdown processing and render it with KaTeX and accessible MathML during the build. Accept both ordinary and imported doubled delimiters. |
| P1 | Open a chapter containing fractions, aligned equations or chemistry notation. Raw markup or missing styles made equations difficult to read. | Bundle KaTeX styles and fonts locally, load the chemistry extension, preserve math in standalone HTML exports and retain a readable error fallback. |
| P1 | Select an original PDF for printing. Regenerated reading styles can change pagination. | Preserve original archived PDFs byte-for-byte where available. HTML-only sources retain their print styles. |
| P2 | Switch reading themes or open an exam collection. Some selected labels and navigation text had insufficient contrast. | Use a contrasting foreground on accent surfaces, inherit it for selected collection counts and remove foreground/background transitions during theme changes. |
| P2 | Open search with a failed index request or navigate by keyboard. Search lacked a clear recovery path and focus handling. | Add retry, focus containment and restoration, and accessible names for controls. |
| P2 | Open narrow chapter pages with wide equations or use the chapter outline on mobile. | Allow equation scrolling with keyboard access when needed and provide a mobile outline. |
| P2 | Import malformed theme or homepage JSON, or delete a personal list. | Validate imported data and file sizes, provide feedback and confirm list deletion. |
| P2 | Download a chapter, disconnect, or deploy a new build with an older offline shell. | Report download/removal outcomes and version the service worker shell by build assets. |
| P2 | Open an unknown page or use browser Back after selecting a subject. | Provide a recovery page and synchronize subject selection with browser history. |
| P2 | Switch between default fonts during first paint on narrow chapter pages. | Preload the default reading and display fonts through Next's local font loader. |
| P2 | Open a practice answer. The expanded control still said “Show answer”. | Provide state-specific visible and accessible labels for all practice disclosures. |
| P2 | Save a chapter or enter reading mode using assistive technology. | Expose pressed state and show the saved label. |
| P2 | Edit a named theme's typeface. Some preset styles overrode the selected font. | Use the selected font in both the preview and reader. |
| P2 | Delete a saved theme or create another new theme. Deletion was immediate and the default new name could collide. | Confirm deletion, preserve the active theme where appropriate and generate a unique draft name. |
| P2 | Reorder the first or last exam chapter. Controls could be activated without moving anything. | Disable unavailable moves and show feedback during exports and offline saves. |
| P2 | Remove a downloaded chapter after its service worker registration was removed. The cache could remain. | Delete the orphaned chapter cache directly. |
| P1 | Print the grammar practice or reported-speech resource. Rendering the interactive archive captured only its first visible card. | Generate a complete editorial PDF with all questions and answers for interactive sources. Preserve archived original PDFs unchanged. |
| P2 | Open any PDF-only resource. Extracted text discarded the original page composition and diagrams, and some titles used archive filenames. | Display the original page images with expandable text transcripts, correct the titles and chapter metadata, and retain the original PDF download. |
| P2 | Open a PDF-only resource while page images load. Missing intrinsic dimensions caused large layout shifts. | Include the original image dimensions in the generated markup and check for shifts above 0.1 in the route sweep. |
| P2 | Open the illustrated mathematics formula sheet at 778 pixels on the deployed site. A late-loading diagram shifted nearby equations. | Reserve dimensions for imported images and initialize the saved reading typography before the first paint. The targeted repeated check reduced the measured shift from 0.1023 to approximately 0.0002. |
| P2 | Open a chapter and immediately activate its reader controls while the application is initializing. An early click could be lost. | Keep reader actions disabled until the saved application state is ready. A delayed-script browser regression test verifies that the controls enable and bookmarks then respond. |
| P2 | Open imported chapter introductions. Some repeated titles or joined labels and explanations. | Remove duplicate titles that match the chapter metadata and repair the known missing word boundaries in the reading view. Preserve source downloads. |

## Verification

See [QA.md](QA.md) for the route and state matrix, [route-qa.json](route-qa.json) for per-run console, network, accessibility, overflow, math and layout measurements, [state-qa.json](state-qa.json) for interactive accessibility checks, and [interaction-qa.json](interaction-qa.json) for behavioral checks.

The continued audit includes the [in-app preview matrix](IN_APP.md) and [reader action matrix](reader-qa.json). Every chapter was exercised for bookmark, focus, outline targets, print, all three export formats, and offline save/removal in Chromium. All 314 practice disclosures were opened and closed.

The [print verification results](print-qa.json) record byte comparisons for 28 original PDFs and text checks for the complete 300-question and 14-card practice editions. The final page of the grammar PDF was also inspected visually.

The final in-app sweep revisited all 48 published page routes. All had headings and no raw bracket or parenthesis math delimiters in their accessibility snapshots. The reported square formula was visually checked in the perimeter section. All 22 page images for the five PDF-only resources returned HTTP 200 and have matching text transcripts.

The in-app browser was used to inspect the reported chapter, theme selection and missing-page recovery. Automated Chromium checks additionally exercise network failure and retry, disconnected reading, file imports, exam exports, keyboard focus, history and adversarial filter input. The math fixture covers incremental text assembly, aligned equations, chemistry and literal input. The app has no live streaming endpoint.
