"use client";
import { useEffect, useState } from "react";
import { isTheme } from "../lib/validation";
import { Palette, Plus, Download, Upload, Trash2 } from "lucide-react";
import { useGrid } from "./shell";
import { presets } from "../lib/themes";
import type { Theme } from "../lib/types";
import { saveFile } from "./actions";
import { themeBackground, themeFont } from "../lib/apply-theme";
export function Appearance() {
  const { state, update } = useGrid();
  const [draft, setDraft] = useState<Theme>(state.theme),
    [message, setMessage] = useState(""),
    [confirmDelete, setConfirmDelete] = useState(false);
  useEffect(() => setDraft(state.theme), [state.theme]);
  const patch = (p: Partial<Theme>) => setDraft((d) => ({ ...d, ...p }));
  function save() {
    if (!isTheme(draft)) {
      setMessage("Enter a valid theme name and settings.");
      return;
    }
    update((s) => ({
      ...s,
      theme: draft,
      themes: [...s.themes.filter((t) => t.name !== draft.name), draft],
    }));
    setMessage("Theme saved");
  }
  async function importTheme(f?: File) {
    if (!f) return;
    try {
      if (f.size > 65536) throw Error("Theme file exceeds 64 KB.");
      const t: unknown = JSON.parse(await f.text());
      if (!isTheme(t)) throw Error("Invalid theme file");
      setDraft(t);
      setMessage("Theme imported. Save to keep it.");
    } catch (e) {
      setMessage(String(e));
    }
  }
  const all = [
    ...presets,
    ...state.themes.filter((t) => !presets.some((p) => p.name === t.name)),
  ].map((t) => state.themes.find((s) => s.name === t.name) || t);
  return (
    <main className="page">
      <div className="page-title">
        <span className="eyebrow">Personal settings</span>
        <h1>Appearance Studio</h1>
        <p>
          Choose a visual style, refine its details, or create a reading
          environment of your own.
        </p>
      </div>
      <div className="studio-layout">
        <section>
          <div className="section-head">
            <h2>Styles</h2>
            <button
              onClick={() => {
                let name = "My theme";
                for (let n = 2; all.some((t) => t.name === name); n++)
                  name = "My theme " + n;
                setDraft({ ...draft, name });
                setConfirmDelete(false);
                setMessage("New theme draft");
              }}
            >
              <Plus size={16} /> New theme
            </button>
          </div>
          <div className="theme-grid">
            {all.map((t) => (
              <button
                key={t.name}
                className={
                  "theme-tile " +
                  (state.theme.name === t.name ? "selected" : "")
                }
                onClick={() => {
                  setDraft(t);
                  update((s) => ({ ...s, theme: t }));
                  setConfirmDelete(false);
                  setMessage("");
                }}
                aria-pressed={state.theme.name === t.name}
                style={{ background: t.bg, color: t.ink }}
              >
                <span
                  className="theme-swatch"
                  style={{
                    background: `linear-gradient(135deg,${t.accent},${t.end})`,
                  }}
                />
                <strong>{t.name}</strong>
                <small>Reading style</small>
              </button>
            ))}
          </div>
        </section>
        <section className="editor-panel">
          <h2>
            <Palette size={20} /> Edit style
          </h2>
          <label>
            Theme name
            <input
              maxLength={80}
              value={draft.name}
              onChange={(e) => patch({ name: e.target.value })}
            />
          </label>
          <div className="color-grid">
            {(["bg", "ink", "accent", "end"] as const).map((k, i) => (
              <label key={k}>
                {["Background", "Text", "Accent", "Gradient end"][i]}
                <input
                  type="color"
                  value={draft[k]}
                  onChange={(e) => patch({ [k]: e.target.value })}
                />
              </label>
            ))}
          </div>
          <label>
            Background effect
            <select
              value={draft.gradient}
              onChange={(e) => patch({ gradient: e.target.value })}
            >
              <option value="none">Solid</option>
              <option value="linear">Linear gradient</option>
              <option value="radial">Radial gradient</option>
            </select>
          </label>
          <label>
            Middle gradient colour
            <input
              type="color"
              value={draft.mid || draft.end}
              onChange={(e) => patch({ mid: e.target.value })}
            />
          </label>
          <label>
            Gradient direction · {draft.angle ?? 135}°
            <input
              type="range"
              min="0"
              max="360"
              value={draft.angle ?? 135}
              onChange={(e) => patch({ angle: Number(e.target.value) })}
            />
          </label>
          <label>
            Typeface
            <select
              value={draft.font}
              onChange={(e) => patch({ font: e.target.value })}
            >
              <option value="sans">Sans serif</option>
              <option value="serif">Serif</option>
              <option value="mono">Monospace</option>
            </select>
          </label>
          {(
            [
              ["size", "Text size", 14, 28, 1],
              ["space", "Line spacing", 1.2, 2.4, 0.1],
              ["width", "Reading width", 480, 1000, 20],
            ] as const
          ).map(([k, l, min, max, step]) => (
            <label key={k}>
              {l} · {draft[k]}
              <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={draft[k]}
                onChange={(e) => patch({ [k]: Number(e.target.value) })}
              />
            </label>
          ))}
          <div
            className="theme-preview"
            style={{
              color: draft.ink,
              background: themeBackground(draft),
              fontFamily: themeFont(draft),
              fontSize: draft.size,
              lineHeight: draft.space,
            }}
          >
            <h3>Reading preview</h3>
            <p>
              Particles move continuously. Diffusion describes the spreading of
              particles from a region of higher concentration.
            </p>
          </div>
          <div className="toolbar-actions">
            <button className="primary" onClick={save}>
              Save and apply
            </button>
            <button
              onClick={() =>
                saveFile(
                  new Blob([JSON.stringify(draft, null, 2)], {
                    type: "application/json",
                  }),
                  "grid-theme.json",
                )
              }
            >
              <Download size={16} /> Export
            </button>
            <label className="file-label">
              <Upload size={16} /> Import
              <input
                type="file"
                accept=".json"
                onChange={(e) => importTheme(e.target.files?.[0])}
              />
            </label>
            {state.themes.some((t) => t.name === draft.name) && (
              <button onClick={() => setConfirmDelete(true)}>
                <Trash2 size={16} /> Delete saved
              </button>
            )}
          </div>
          {confirmDelete && (
            <div
              className="delete-confirm"
              role="group"
              aria-label="Confirm theme deletion"
            >
              <p>Delete the saved settings for {draft.name}?</p>
              <button
                onClick={() => {
                  update((s) => {
                    const fallback =
                      presets.find((t) => t.name === draft.name) || presets[0];
                    return {
                      ...s,
                      themes: s.themes.filter((t) => t.name !== draft.name),
                      theme: s.theme.name === draft.name ? fallback : s.theme,
                    };
                  });
                  setDraft(
                    presets.find((t) => t.name === draft.name) ||
                      (state.theme.name === draft.name
                        ? presets[0]
                        : state.theme),
                  );
                  setConfirmDelete(false);
                  setMessage("Saved theme deleted");
                }}
              >
                Confirm deletion
              </button>
              <button onClick={() => setConfirmDelete(false)}>Cancel</button>
            </div>
          )}
          {message && <p role="status">{message}</p>}
        </section>
      </div>
    </main>
  );
}
