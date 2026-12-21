"use client";
import { useEffect, useState } from "react";
import { Download, ArrowUp, ArrowDown } from "lucide-react";
import { Horizon } from "./horizon";
import { saveFile } from "./actions";
type Config = {
  headline: string;
  subtitle: string;
  hero: string;
  accent: string;
  featuredSubjects: string[];
  sections: string[];
};
export function HomeEditor({
  initial,
  subjects,
}: {
  initial: Config;
  subjects: string[];
}) {
  const [draft, setDraft] = useState(initial),
    [ready, setReady] = useState(false),
    [message, setMessage] = useState("");
  useEffect(() => {
    try {
      const d = localStorage.getItem("grid-home-draft");
      if (d) setDraft(JSON.parse(d));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem("grid-home-draft", JSON.stringify(draft));
  }, [draft, ready]);
  const patch = (p: Partial<Config>) => setDraft((d) => ({ ...d, ...p }));
  function move(i: number, n: number) {
    const a = [...draft.sections];
    if (i + n < 0 || i + n >= a.length) return;
    [a[i], a[i + n]] = [a[i + n], a[i]];
    patch({ sections: a });
  }
  return (
    <main className="page">
      <div className="page-title">
        <span className="eyebrow">Owner tools</span>
        <h1>Homepage editor</h1>
        <p>
          Shape the GRID homepage, preview your changes, and export the settings
          for publication.
        </p>
      </div>
      <div className="studio-layout">
        <section className="editor-panel">
          <label>
            Headline
            <input
              value={draft.headline}
              onChange={(e) => patch({ headline: e.target.value })}
            />
          </label>
          <label>
            Subtitle
            <textarea
              value={draft.subtitle}
              onChange={(e) => patch({ subtitle: e.target.value })}
            />
          </label>
          <label>
            Hero artwork
            <select
              value={draft.hero}
              onChange={(e) => patch({ hero: e.target.value })}
            >
              <option value="horizon">Horizon</option>
              <option value="gradient">Gradient</option>
              <option value="plain">Plain</option>
            </select>
          </label>
          <label>
            Hero accent
            <input
              type="color"
              value={draft.accent}
              onChange={(e) => patch({ accent: e.target.value })}
            />
          </label>
          <h3>Featured subjects</h3>
          {subjects.map((s) => (
            <label className="check-label" key={s}>
              <input
                type="checkbox"
                checked={draft.featuredSubjects.includes(s)}
                onChange={(e) =>
                  patch({
                    featuredSubjects: e.target.checked
                      ? [...draft.featuredSubjects, s]
                      : draft.featuredSubjects.filter((x) => x !== s),
                  })
                }
              />
              {s}
            </label>
          ))}
          <h3>Section order</h3>
          {draft.sections.map((s, i) => (
            <div className="list-item" key={s}>
              {s}
              <div>
                <button onClick={() => move(i, -1)} aria-label="Move up">
                  <ArrowUp size={15} />
                </button>
                <button onClick={() => move(i, 1)} aria-label="Move down">
                  <ArrowDown size={15} />
                </button>
              </div>
            </div>
          ))}
          <div className="toolbar-actions">
            <button
              className="primary"
              onClick={() =>
                saveFile(
                  new Blob([JSON.stringify(draft, null, 2)], {
                    type: "application/json",
                  }),
                  "home.json",
                )
              }
            >
              <Download size={16} /> Export settings
            </button>
            <button onClick={() => setDraft(initial)}>Reset</button>
          </div>
          <label>
            Import settings
            <input
              type="file"
              accept=".json"
              onChange={async (e) => {
                try {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  const d = JSON.parse(await f.text());
                  if (
                    typeof d.headline !== "string" ||
                    typeof d.subtitle !== "string" ||
                    !Array.isArray(d.sections) ||
                    !d.sections.every((s: string) =>
                      ["subjects", "exams", "recent"].includes(s),
                    ) ||
                    !Array.isArray(d.featuredSubjects) ||
                    !/^#[0-9a-f]{6}$/i.test(d.accent)
                  )
                    throw Error("Invalid settings");
                  setDraft(d);
                  setMessage("Settings imported");
                } catch {
                  setMessage("Could not import settings");
                }
              }}
            />
          </label>
          <p role="status">{message}</p>
        </section>
        <section className="preview-window">
          <div className="preview-bar">Live preview</div>
          <div className="preview-hero" style={{ background: draft.accent }}>
            {draft.hero === "horizon" && <Horizon accent={draft.accent} />}
            <div>
              <h2>{draft.headline}</h2>
              <p>{draft.subtitle}</p>
            </div>
          </div>
          <div className="preview-sections">
            {draft.sections.map((s) => (
              <div key={s}>
                <h3>
                  {s === "subjects"
                    ? "Browse by subject"
                    : s === "exams"
                      ? "Exam collections"
                      : "Explore notes"}
                </h3>
                {s === "subjects" && (
                  <p>{draft.featuredSubjects.join(" · ")}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
