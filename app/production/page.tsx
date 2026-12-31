import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { marked } from "marked";
import sanitizeHtml from "sanitize-html";
import { CopyBrief } from "../../components/copy-brief";
export const metadata = { title: "Production Briefs | GRID" };
const briefs = [
  ["01-academic-production", "Academic production"],
  ["02-assessment", "Assessment and practice"],
  ["03-interactive-learning", "Interactive learning"],
  ["04-design-review", "Design and accessibility"],
  ["05-integration-release", "Integration and release"],
];
export default async function ProductionPage() {
  const items = await Promise.all(
    briefs.map(async ([file, title]) => {
      const source = await readFile(
        join(process.cwd(), "docs/master-prompts", file + ".md"),
        "utf8",
      );
      const html = sanitizeHtml(await marked.parse(source));
      return { file, title, source, html };
    }),
  );
  return (
    <main className="page study-workspace">
      <div className="page-title">
        <span className="eyebrow">GRID production</span>
        <h1>Production Briefs</h1>
        <p>
          Five coordinated prompts for academic content, assessment, learning
          tools, design review and release.
        </p>
      </div>
      <section className="study-panel">
        <h2>Execution goal</h2>
        <p>Run the briefs together and record coverage before publishing.</p>
        <CopyBrief text="/goal Complete the five coordinated GRID production briefs in docs/master-prompts. Preserve the existing library and original PDFs. Integrate the Academic, Revision and Recall editions, Question Bank, Sample Papers, Examination Hall, Flashcards, Grammar Studio, Poetry Studio and supporting study workspace. Run design review alongside implementation. Verify sources, rendering, examination readiness, static export and deployment. Record coverage honestly and await both examination portions before claiming complete syllabus coverage. Exclude the standalone Marking Scheme Explorer." />
      </section>
      {items.map((item) => (
        <details className="study-panel atlas-subject" key={item.file}>
          <summary>{item.title}</summary>
          <CopyBrief text={item.source} />
          <article
            className="production-copy"
            dangerouslySetInnerHTML={{ __html: item.html }}
          />
        </details>
      ))}
    </main>
  );
}
