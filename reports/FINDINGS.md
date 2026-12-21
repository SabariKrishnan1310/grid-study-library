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

## Verification

See [QA.md](QA.md) for the route and state matrix, [route-qa.json](route-qa.json) for per-run console, network, accessibility, overflow, math and layout measurements, [state-qa.json](state-qa.json) for interactive accessibility checks, and [interaction-qa.json](interaction-qa.json) for behavioral checks.

The in-app browser was used to inspect the reported chapter, theme selection and missing-page recovery. Automated Chromium checks additionally exercise network failure and retry, disconnected reading, file imports, exam exports, keyboard focus, history and adversarial filter input. The math fixture covers incremental text assembly, aligned equations, chemistry and literal input. The app has no live streaming endpoint.
