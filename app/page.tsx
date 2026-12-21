import { homeMetadata } from "../lib/metadata";
export const metadata = homeMetadata;
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Layers } from "lucide-react";
import { Horizon } from "../components/horizon";
import { HomeSearch, SubjectArt } from "../components/widgets";
import { chapters, homeConfig, official } from "../lib/catalog";
export default function Home() {
  const subjects = [...new Set(chapters.map((c) => c.subject))].sort();
  return (
    <main className="home">
      <section
        className={"hero hero-" + homeConfig.hero}
        style={{ "--hero-accent": homeConfig.accent } as React.CSSProperties}
      >
        {homeConfig.hero === "horizon" && (
          <Horizon accent={homeConfig.accent} />
        )}
        <div className="hero-content">
          <div className="hero-kicker">
            <span className="signal" /> GRID STUDY LIBRARY
          </div>
          <h1>{homeConfig.headline}</h1>
          <p>{homeConfig.subtitle}</p>
          <div className="hero-actions">
            <HomeSearch />
            <Link className="hero-browse" href="/library/">
              Browse library <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
        <div className="hero-bottom">
          <span>GRID / LEARNING ARCHIVE</span>
          <span>{chapters.length} STUDY RESOURCES</span>
        </div>
      </section>
      <section className="grid-pledge" aria-label="The GRID principle">
        <div className="pledge-title">
          <span className="eyebrow">The GRID principle</span>
          <h2>Knowledge for all.</h2>
        </div>
        <p>
          Let knowledge be our foundation, discipline our strength, and
          excellence our standard. Every resource here carries the work of a
          community committed to learning together.
        </p>
      </section>
      <div className="home-body">
        {homeConfig.sections.map((section) =>
          section === "subjects" ? (
            <section className="home-section" key={section}>
              <div className="section-head">
                <div>
                  <span className="eyebrow">The collection</span>
                  <h2>Explore by subject</h2>
                </div>
                <Link className="text-link" href="/library/">
                  View full library <ArrowRight size={17} />
                </Link>
              </div>
              <div className="subject-grid">
                {[...subjects]
                  .sort((a, b) => {
                    const x = homeConfig.featuredSubjects.indexOf(a),
                      y = homeConfig.featuredSubjects.indexOf(b);
                    return (x < 0 ? 99 : x) - (y < 0 ? 99 : y);
                  })
                  .map((s, i) => (
                    <Link
                      key={s}
                      className={"subject-card art-" + (i % 5)}
                      href={"/library/?subject=" + encodeURIComponent(s)}
                    >
                      <SubjectArt index={i} />
                      <div className="subject-info">
                        <span className="eyebrow">
                          {chapters.filter((c) => c.subject === s).length}{" "}
                          resources
                        </span>
                        <h3>{s}</h3>
                        <ArrowUpRight size={19} />
                      </div>
                    </Link>
                  ))}
              </div>
            </section>
          ) : section === "exams" ? (
            <section className="home-section" key={section}>
              <div className="section-head">
                <div>
                  <span className="eyebrow">Revision collections</span>
                  <h2>Exam collections</h2>
                </div>
                <Link href="/exams/" className="text-link">
                  View lists <ArrowRight size={17} />
                </Link>
              </div>
              {official.map((e) => (
                <Link className="collection-row" href="/exams/" key={e.id}>
                  <Layers size={23} />
                  <strong>{e.name}</strong>
                  <span>{e.ids.length} chapters</span>
                  <ArrowUpRight size={18} />
                </Link>
              ))}
            </section>
          ) : (
            <section className="home-section" key={section}>
              <div className="section-head">
                <div>
                  <span className="eyebrow">From the archive</span>
                  <h2>Study resources</h2>
                </div>
              </div>
              <div className="note-grid">
                {chapters.slice(0, 4).map((c) => (
                  <Link
                    className="note-card"
                    href={"/chapter/" + c.id + "/"}
                    key={c.id}
                  >
                    <BookOpen size={20} />
                    <span className="eyebrow">
                      {c.subject} · Grade {c.grade}
                    </span>
                    <h3>{c.title}</h3>
                    <span className="text-link">
                      Read chapter <ArrowRight size={15} />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ),
        )}
      </div>
    </main>
  );
}
