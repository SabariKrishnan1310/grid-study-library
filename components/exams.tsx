"use client";
import { useState } from "react";
import Link from "next/link";
import { Plus, Trash2, Download, ArrowUp, ArrowDown } from "lucide-react";
import { useGrid } from "./shell";
import { pack, offlineDownload } from "./actions";
import type { Chapter, Exam } from "../lib/types";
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
    [confirmDelete, setConfirmDelete] = useState(false);
  const list = [...official, ...state.lists].find((l) => l.id === active);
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
  }
  function setIds(ids: string[]) {
    update((s) => ({
      ...s,
      lists: s.lists.map((l) => (l.id === active ? { ...l, ids } : l)),
    }));
  }
  async function offline() {
    if (!list) return;
    try {
      for (const id of list.ids) {
        await offlineDownload(
          id,
          chapters.find((c) => c.id === id)?.assets || [],
        );
        update((s) => ({ ...s, offline: [...new Set([...s.offline, id])] }));
      }
      setMessage("Exam pack saved offline");
    } catch (e) {
      setMessage(String(e));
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
        <button className="primary">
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
              }}
            >
              <strong>{l.name}</strong>
              <span>{l.ids.length} chapters</span>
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
              {list.ids.map((id, i) => (
                <div className="list-item" key={id}>
                  <Link href={"/chapter/" + id + "/"}>
                    {chapters.find((c) => c.id === id)?.title || id}
                  </Link>
                  {!official.some((x) => x.id === active) && (
                    <div>
                      <button
                        aria-label="Move up"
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
                    disabled={!list.ids.length}
                    key={f}
                    onClick={() =>
                      pack(list.ids, f).catch((e) => setMessage(String(e)))
                    }
                  >
                    <Download size={15} /> {f.toUpperCase()}
                  </button>
                ))}
                <button disabled={!list.ids.length} onClick={offline}>
                  Save offline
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
