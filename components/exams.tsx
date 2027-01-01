"use client";
import { useState } from "react";
import Link from "./grid-link";
import { Plus, Trash2, Download, ArrowUp, ArrowDown } from "lucide-react";
import { useGrid } from "./shell";
import { pack, offlineDownload } from "./actions";
import type { Chapter, Exam } from "../lib/types";
import { examSchedules } from "../lib/exam-portions";
export function Exams({
  chapters,
  official,
}: {
  chapters: Chapter[];
  official: Exam[];
}) {
  const { state, update } = useGrid();
  const [name, setName] = useState(""),
    [active, setActive] = useState(""),
    [message, setMessage] = useState(""),
    [busy, setBusy] = useState(false),
    [confirmDelete, setConfirmDelete] = useState(false);
  const list = [...official, ...state.lists].find((l) => l.id === active);
  const schedule = examSchedules.find((s) => s.id === active);
  function create() {
    if (!name.trim()) {
      setMessage("Enter a name for your exam list.");
      return;
    }
    const id = crypto.randomUUID();
    update((s) => ({
      ...s,
      lists: [...s.lists, { id, name: name.trim(), ids: [] }],
    }));
    setActive(id);
    setName("");
    setMessage("");
  }
  function setIds(ids: string[]) {
    update((s) => ({
      ...s,
      lists: s.lists.map((l) => (l.id === active ? { ...l, ids } : l)),
    }));
  }
  async function offline() {
    if (!list || busy) return;
    setBusy(true);
    setMessage("");
    try {
      for (const id of list.ids) {
        await offlineDownload(
          id,
          chapters.find((c) => c.id === id)?.assets || [],
          chapters.find((c) => c.id === id)?.originalPdf,
        );
        update((s) => ({ ...s, offline: [...new Set([...s.offline, id])] }));
      }
      setMessage("Exam pack saved offline");
    } catch (e) {
      setMessage(String(e));
    } finally {
      setBusy(false);
    }
  }
  async function exportPack(format: string) {
    if (!list || busy) return;
    setBusy(true);
    setMessage("");
    try {
      await pack(list.ids, format);
      setMessage("Exam pack downloaded");
    } catch (e) {
      setMessage(String(e));
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="page">
      <div className="page-title">
        <span className="eyebrow">Revision collections</span>
        <h1>Exam lists</h1>
        <p>Bring your revision resources together and prepare with purpose.</p>
      </div>
      <form
        className="filters"
        onSubmit={(e) => {
          e.preventDefault();
          create();
        }}
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          aria-label="Name your exam list"
          maxLength={100}
          placeholder="Name your exam list"
          required
        />
        <button className="primary" disabled={busy}>
          <Plus size={17} /> Create list
        </button>
      </form>
      <div className="exam-layout">
        <div>
          {[...official, ...state.lists].map((l) => (
            <button
              key={l.id}
              className={
                "collection-row " + (active === l.id ? "selected" : "")
              }
              aria-pressed={active === l.id}
              onClick={() => {
                setActive(l.id);
                setConfirmDelete(false);
                setMessage("");
              }}
            >
              <strong>{l.name}</strong>
              <span>
                {l.ids.length} {l.ids.length === 1 ? "chapter" : "chapters"}
              </span>
            </button>
          ))}
        </div>
        <section className="exam-detail">
          {list ? (
            <>
              <h2>{list.name}</h2>
              <p className="eyebrow">
                {official.some((x) => x.id === active)
                  ? "Official GRID list"
                  : "Personal list"}
              </p>
              {schedule && (
                <div className="exam-schedule">
                  {schedule.notes.map((note) => (
                    <p key={note}>{note}</p>
                  ))}
                  <h3>Examination portions</h3>
                  {schedule.days.map((day) => (
                    <details className="study-panel" key={day.date}>
                      <summary>
                        {new Date(day.date + "T12:00:00Z").toLocaleDateString(
                          "en-GB",
                          {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                            timeZone: "UTC",
                          },
                        )}{" "}
                        · {day.label}
                      </summary>
                      {day.portions.map((portion) => (
                        <section key={portion.subject}>
                          <h4>{portion.subject}</h4>
                          <ul>
                            {portion.topics.map((topic) => (
                              <li key={topic}>{topic}</li>
                            ))}
                          </ul>
                          {!!portion.resources?.length && (
                            <div className="exam-related">
                              <strong>Related library resources</strong>
                              {portion.resources.map((id) => {
                                const chapter = chapters.find(
                                  (c) => c.id === id,
                                );
                                if (!chapter) return null;
                                const editions = id.endsWith(
                                  "-study-grid-academic",
                                )
                                  ? ["academic", "revision", "recall"]
                                      .map((tier) => ({
                                        tier,
                                        id: id.replace(/academic$/, tier),
                                      }))
                                      .filter((edition) =>
                                        chapters.some(
                                          (c) => c.id === edition.id,
                                        ),
                                      )
                                  : [];
                                return (
                                  <div key={id}>
                                    <Link href={"/chapter/" + id + "/"}>
                                      {chapter.title}
                                    </Link>
                                    {!!editions.length && (
                                      <span>
                                        {" · "}
                                        {editions.map((edition, index) => (
                                          <span key={edition.id}>
                                            {index > 0 && " / "}
                                            <Link
                                              href={
                                                "/chapter/" + edition.id + "/"
                                              }
                                            >
                                              {edition.tier}
                                            </Link>
                                          </span>
                                        ))}
                                      </span>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </section>
                      ))}
                    </details>
                  ))}
                  <h3>Available resources in this collection</h3>
                  <p>
                    Related resources may cover only part of a portion. Use the
                    topic list above to check the full syllabus.
                  </p>
                </div>
              )}
              {list.ids.map((id, i) => (
                <div className="list-item" key={id}>
                  <Link href={"/chapter/" + id + "/"}>
                    {chapters.find((c) => c.id === id)?.title || id}
                  </Link>
                  {!official.some((x) => x.id === active) && (
                    <div>
                      <button
                        aria-label="Move up"
                        disabled={i === 0 || busy}
                        onClick={() => {
                          if (i) {
                            const a = [...list.ids];
                            [a[i - 1], a[i]] = [a[i], a[i - 1]];
                            setIds(a);
                          }
                        }}
                      >
                        <ArrowUp size={15} />
                      </button>
                      <button
                        aria-label="Move down"
                        disabled={i === list.ids.length - 1 || busy}
                        onClick={() => {
                          if (i < list.ids.length - 1) {
                            const a = [...list.ids];
                            [a[i + 1], a[i]] = [a[i], a[i + 1]];
                            setIds(a);
                          }
                        }}
                      >
                        <ArrowDown size={15} />
                      </button>
                      <button
                        aria-label="Remove chapter"
                        onClick={() => setIds(list.ids.filter((x) => x !== id))}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  )}
                </div>
              ))}
              {!official.some((x) => x.id === active) && (
                <select
                  aria-label="Add chapter"
                  value=""
                  onChange={(e) => setIds([...list.ids, e.target.value])}
                >
                  <option value="">Add a chapter…</option>
                  {chapters
                    .filter((c) => !list.ids.includes(c.id))
                    .map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title} · {c.subject}
                      </option>
                    ))}
                </select>
              )}
              <div className="toolbar-actions">
                {["pdf", "html", "md"].map((f) => (
                  <button
                    disabled={!list.ids.length || busy}
                    key={f}
                    onClick={() => exportPack(f)}
                  >
                    <Download size={15} /> {f.toUpperCase()}
                  </button>
                ))}
                <button disabled={!list.ids.length || busy} onClick={offline}>
                  {busy ? "Working…" : "Save offline"}
                </button>
              </div>
              {!official.some((x) => x.id === active) &&
                (confirmDelete ? (
                  <div
                    className="delete-confirm"
                    role="group"
                    aria-label="Confirm list deletion"
                  >
                    <p>
                      Delete this personal list? Its chapter resources will
                      remain available.
                    </p>
                    <button
                      onClick={() => {
                        update((s) => ({
                          ...s,
                          lists: s.lists.filter((x) => x.id !== active),
                        }));
                        setActive("");
                        setConfirmDelete(false);
                      }}
                    >
                      Confirm deletion
                    </button>
                    <button onClick={() => setConfirmDelete(false)}>
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button onClick={() => setConfirmDelete(true)}>
                    <Trash2 size={16} /> Delete list
                  </button>
                ))}
            </>
          ) : (
            <p>
              Select an official GRID list or create a personal collection for
              your preparation.
            </p>
          )}
        </section>
      </div>
      {message && (
        <button className="toast" onClick={() => setMessage("")}>
          {message} · Dismiss
        </button>
      )}
    </main>
  );
}
