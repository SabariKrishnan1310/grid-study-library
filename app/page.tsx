import {
  ResumeStrip,
  StudyNavigation,
  HomeNoteCard,
  HomeSubjectCard,
} from "../components/study-tools";
import { homeMetadata } from "../lib/metadata";
export const metadata = homeMetadata;
import Link from "../components/grid-link";
import { ArrowRight, ArrowUpRight, BookOpen, Layers, Columns3, GraduationCap } from "lucide-react";
import { Reveal } from "../components/reveal";
import { Horizon } from "../components/horizon";
import { HomeSearch } from "../components/widgets";
import { chapters, summary, homeConfig, official } from "../lib/catalog";
export default function Home() {
  const subjects = [...new Set(chapters.map((c) => c.subject))].sort();
  return (
    <main className="home grid-home">
      <section
        className={"hero hero-" + homeConfig.hero}
        style={{ "--hero-accent": homeConfig.accent } as React.CSSProperties}
      >
        {homeConfig.hero === "horizon" && (
          <Horizon accent={homeConfig.accent} />
        )}
        <div className="orbital-readout" aria-hidden="true">
          <span>
            ORBIT <b>LEO SIMULATION</b>
          </span>
          <span>
            STATUS <b>ARCHIVE ONLINE</b>
          </span>
        </div>
        <div className="hero-content">
          <div className="hero-kicker">
            <span className="signal" /> GRID STUDY LIBRARY · {chapters.length}{" "}
            RESOURCES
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
          <a className="scroll-cue" href="#principle">
            SCROLL ↓
          </a>
        </div>
      </section>
      <div className="home-path-heading">
        <div><span className="eyebrow">Study workspace</span><h2>Choose your next step</h2></div>
        <span>Plan · Study · Practise</span>
      </div>
      <section className="home-study-paths" aria-label="Study tools">
        <Link href="/board/"><Columns3 size={22}/><span><strong>Personal study board</strong><small>Plan, move and track your chapters</small></span><ArrowUpRight size={18}/></Link>
        <Link href="/practice/"><GraduationCap size={22}/><span><strong>Question bank</strong><small>Practise by subject and topic</small></span><ArrowUpRight size={18}/></Link>
        <Link href="/library/"><BookOpen size={22}/><span><strong>Study library</strong><small>Find notes and revision editions</small></span><ArrowUpRight size={18}/></Link>
      </section>
      <div className="home-resume">
        <ResumeStrip chapters={summary} />
      </div>
      <section
        id="principle"
        className="grid-pledge"
        aria-label="The GRID principle"
      >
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
      <Reveal>
        <section className="collection-stats" aria-label="Library statistics">
          <div>
            <strong>{chapters.length}</strong>
            <span>Study resources</span>
          </div>
          <div>
            <strong>{String(subjects.length).padStart(2, "0")}</strong>
            <span>Core subjects</span>
          </div>
          <div>
            <strong>100%</strong>
            <span>Free access</span>
          </div>
        </section>
      </Reveal>
      <div className="home-body">
        {homeConfig.sections.map((section) =>
          section === "subjects" ? (
            <section id="subjects" className="home-section" key={section}>
              <div className="section-head">
                <div>
                  <span className="eyebrow">The collection</span>
                  <h2>Explore by subject</h2>
                </div>
                <Link className="text-link" href="/library/">
                  View full library <ArrowRight size={17} />
                </Link>
              </div>
              <StudyNavigation>
                <div className="subject-grid">
                  {[...subjects]
                    .sort((a, b) => {
                      const x = homeConfig.featuredSubjects.indexOf(a),
                        y = homeConfig.featuredSubjects.indexOf(b);
                      return (x < 0 ? 99 : x) - (y < 0 ? 99 : y);
                    })
                    .map((s, i) => (
                      <HomeSubjectCard
                        key={s}
                        subject={s}
                        index={i}
                        chapters={summary.filter((c) => c.subject === s)}
                      />
                    ))}
                </div>
              </StudyNavigation>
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
              <StudyNavigation>
                <div className="note-grid">
                  {summary.slice(0, 4).map((c) => (
                    <HomeNoteCard key={c.id} chapter={c} />
                  ))}
                </div>
              </StudyNavigation>
            </section>
          ),
        )}
      </div>
    </main>
  );
}
