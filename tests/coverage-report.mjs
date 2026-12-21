import fs from "node:fs";
const routes = JSON.parse(fs.readFileSync("reports/route-qa.json", "utf8"));
const states = JSON.parse(fs.readFileSync("reports/state-qa.json", "utf8"));
const interactions = JSON.parse(
  fs.readFileSync("reports/interaction-qa.json", "utf8"),
);
const readers = JSON.parse(fs.readFileSync("reports/reader-qa.json", "utf8"));
const names = [...new Set(routes.map((r) => r.route))];
const failed = (r) =>
  r.status !== 200 ||
  r.errors.length ||
  r.accessibility.length ||
  r.overflow ||
  r.mathErrors ||
  r.csp?.length;
const lines = [
  "# GRID quality coverage",
  "",
  "## Page matrix",
  "",
  "Each page is checked at 1440, 1024, 778, 390 and 320 pixels in light and dark schemes. Results include HTTP status, console and request errors, accessibility checks, document overflow, math errors, CSP events and layout shifts. Raw results are in [route-qa.json](route-qa.json).",
  "",
  "| Route | Runs | Passing |",
  "| --- | ---: | ---: |",
  ...names.map((name) => {
    const rows = routes.filter((r) => r.route === name);
    return `| \`${name}\` | ${rows.length} | ${rows.filter((r) => !failed(r)).length} |`;
  }),
  "",
  "## Interactive states",
  "",
  "The following states are checked at desktop and mobile widths in both schemes. The raw results are in [state-qa.json](state-qa.json).",
  "",
  "| State | Runs | Passing |",
  "| --- | ---: | ---: |",
  ...[...new Set(states.map((r) => r.name))].map((name) => {
    const rows = states.filter((r) => r.name === name);
    return `| ${name} | ${rows.length} | ${rows.filter((r) => !r.errors.length && !r.violations.length && !r.overflow).length} |`;
  }),
  "",
  "## Interaction tests",
  "",
  ...interactions.map((r) => `- ${r.ok ? "Pass" : "Fail"} — ${r.name}`),
  "",
  "## Reader action matrix",
  "",
  "The [reader action results](reader-qa.json) cover bookmarks, focus mode, outline targets, original PDF printing, PDF/HTML/Markdown downloads, and offline save and removal for every chapter.",
  "",
  "| Chapter | Checks | Errors |",
  "| --- | ---: | ---: |",
  ...readers.map(
    (r) => `| \`${r.id}\` | ${r.checks.length} | ${r.errors.length} |`,
  ),
  "",
  "## Scope",
  "",
  "The library is a static public site. It has no authentication wall, server-side account management, pagination or live streaming endpoint. Personal lists and settings are stored on the device. The math fixture simulates incremental input and checks literal code/input preservation. Automated checks cannot prove every possible input, assistive technology or device behaves correctly. Original PDFs remain separate downloads and should be reviewed against their source editions.",
  "",
];
fs.writeFileSync("reports/QA.md", lines.join("\n"));
