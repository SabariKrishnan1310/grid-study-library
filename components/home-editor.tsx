"use client";
import { useEffect, useState } from "react";
import { Download, ArrowUp, ArrowDown } from "lucide-react";
import { Horizon } from "./horizon";
import { saveFile } from "./actions";
import { isHomeConfig, type HomeConfig as Config } from "../lib/validation";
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
      if (d) {
        const parsed: unknown = JSON.parse(d);
        if (isHomeConfig(parsed)) setDraft(parsed);
      }
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) {
      try {
        localStorage.setItem("grid-home-draft", JSON.stringify(draft));
      } catch {}
    }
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
              maxLength={160}
              value={draft.headline}
              onChange={(e) => patch({ headline: e.target.value })}
            />
          </label>
          <label>
            Subtitle
            <textarea
              maxLength={600}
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
                <button
                  disabled={i === 0}
                  onClick={() => move(i, -1)}
                  aria-label="Move up"
                >
                  <ArrowUp size={15} />
                </button>
                <button
                  disabled={i === draft.sections.length - 1}
                  onClick={() => move(i, 1)}
                  aria-label="Move down"
                >
                  <ArrowDown size={15} />
                </button>
              </div>
            </div>
          ))}
          <div className="toolbar-actions">
            <button
              disabled={!isHomeConfig(draft)}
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
                  if (f.size > 65536) throw Error("File too large");
                  const d: unknown = JSON.parse(await f.text());
                  if (!isHomeConfig(d)) throw Error("Invalid settings");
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
