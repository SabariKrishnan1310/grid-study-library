import Link from "../../components/grid-link";
import { summary } from "../../lib/catalog";
import { chapterGroups, variant } from "../../lib/groups";
export const metadata = { title: "Syllabus Atlas | GRID" };
export default function Page() {
  const subjects = [...new Set(summary.map((c) => c.subject))].sort();
  return (
    <main className="page study-workspace">
      <div className="page-title">
        <span className="eyebrow">Study</span>
        <h1>Syllabus Atlas</h1>
        <p>
          Explore the chapters currently in the GRID collection and their
          available editions.
        </p>
      </div>
      {subjects.map((s) => (
        <details className="study-panel atlas-subject" key={s}>
          <summary>
            {s}{" "}
            <small>
              {summary.filter((c) => c.subject === s).length} resources
            </small>
          </summary>
          {chapterGroups(summary.filter((c) => c.subject === s)).map((g) => (
            <div className="atlas-chapter" key={g.id}>
              <h3>
                {g.number ? "Chapter " + g.number + " · " : ""}
                {g.title}
              </h3>
              <div className="toolbar-actions">
                {g.items.map((c) => (
                  <Link key={c.id} href={"/chapter/" + c.id + "/"}>
                    {variant(c)}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </details>
      ))}
    </main>
  );
}
