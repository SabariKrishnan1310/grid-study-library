"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "./grid-link";
import { ArrowDown, ArrowUpRight, Check, GripVertical, Plus, Search, Trash2, X } from "lucide-react";
import { boardKey, moveCard, parseBoard, stages, type BoardCard, type Stage } from "../lib/study-board";
import type { Chapter } from "../lib/types";
import "./study-board.css";

export function StudyBoard({ chapters }: { chapters: Chapter[] }) {
  const [cards, setCards] = useState<BoardCard[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const [editor, setEditor] = useState<BoardCard | null>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All subjects");
  const [drag, setDrag] = useState("");
  const [over, setOver] = useState<Stage | null>(null);
  const [notice, setNotice] = useState("");
  const [pick, setPick] = useState("");
  useEffect(() => {
    try { setCards(parseBoard(JSON.parse(localStorage.getItem(boardKey) || "[]"))); }
    catch { setStorageError(true); }
    const id = new URLSearchParams(window.location.search).get("chapter");
    const chapter = chapters.find(c => c.id === id);
    if (chapter) {
      setEditor({ id: crypto.randomUUID(), title: chapter.title.slice(0, 160), subject: chapter.subject, chapterId: chapter.id, stage: "To study", due: "", notes: "" });
      window.history.replaceState(null, "", window.location.pathname);
    }
    setLoaded(true);
    const sync = (e: StorageEvent) => {
      if (e.key === boardKey) {
        try { setCards(parseBoard(JSON.parse(e.newValue || "[]"))); } catch {}
      }
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [chapters]);
  useEffect(() => {
    if (loaded) {
      try { localStorage.setItem(boardKey, JSON.stringify(cards)); }
      catch { setStorageError(true); }
    }
  }, [cards, loaded]);
  const subjects = [...new Set(cards.map(c => c.subject))].sort();
  const options = useMemo(() => {
    const q = query.trim().toLowerCase();
    return chapters.filter(c => c.id.endsWith("-grid-academic") &&
      (c.title + " " + c.subject).toLowerCase().includes(q)).slice(0, 30);
  }, [chapters, query]);
  const completed = cards.filter(c => c.stage === "Completed").length;
  function openNew(stage: Stage = "To study") {
    setQuery(""); setPick("");
    setEditor({ id: crypto.randomUUID(), title: "", subject: "General", chapterId: "", stage, due: "", notes: "" });
  }
  function move(id: string, stage: Stage, before?: string) {
    setCards(prev => moveCard(prev, id, stage, before));
    setNotice("Moved to " + stage + ".");
    setDrag(""); setOver(null);
  }
  function save() {
    if (!editor || !editor.title.trim()) return;
    const cleaned = { ...editor, title: editor.title.trim(), subject: editor.subject.trim() || "General" };
    setCards(prev => prev.some(c => c.id === cleaned.id) ? prev.map(c => c.id === cleaned.id ? cleaned : c) : [...prev, cleaned]);
    setEditor(null); setNotice("Study card saved.");
  }
  return <main className="page board-page">
    <header className="board-heading">
      <div><div className="board-breadcrumb"><Link href="/workspace/">Workspace</Link> / Study board</div>
        <div className="board-eyebrow"><span/> Personal workspace</div>
        <h1>Personal study board</h1>
        <p>Plan your chapters, move work through revision, and see your progress.</p>
      </div>
      <div className="board-heading-action"><span>Private to this browser</span><button className="board-primary" onClick={() => openNew()}><Plus size={18}/> Add study card</button></div>
    </header>
    <section className="board-overview" aria-label="Board progress">
      <div><span>Study cards</span><strong>{cards.length}</strong></div>
      <div><span>In progress</span><strong>{cards.filter(c => c.stage === "In progress").length}</strong></div>
      <div><span>Completed</span><strong>{completed}</strong></div>
      <div className="board-meter"><span>Completion · {cards.length ? Math.round(completed / cards.length * 100) : 0}%</span>
        <progress value={completed} max={cards.length || 1}/></div>
    </section>
    <div className="board-controls"><h2>Study pipeline</h2>
      <label>Subject <select value={subjects.includes(filter) ? filter : "All subjects"} onChange={e => setFilter(e.target.value)}>
        {["All subjects", ...subjects].map(s => <option key={s}>{s}</option>)}
      </select></label>
    </div>
    <p className="board-help">Drag cards between stages or use the Move menu. On mobile, scroll across the stages. Your board stays in this browser.</p>
    {storageError && <p role="alert">Browser storage is unavailable or invalid. Changes may not persist.</p>}
    <div className="board-columns" role="region" aria-label="Study stages" tabIndex={0}>
      {stages.map((stage, i) => {
        const visible = cards.filter(c => c.stage === stage && (filter === "All subjects" || c.subject === filter));
        return <section key={stage} className={"board-column" + (over === stage ? " board-over" : "")}
          onDragOver={e => { if (drag) { e.preventDefault(); setOver(stage); } }}
          onDrop={e => { e.preventDefault(); if (drag) move(drag, stage); }}>
          <header><span className={"stage-dot stage-" + i}/><h3>{stage}</h3><span className="stage-count">{visible.length}</span></header>
          {visible.map(c => <article key={c.id} className="board-card" draggable
            onDragStart={e => { setDrag(c.id); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", c.id); }}
            onDragEnd={() => { setDrag(""); setOver(null); }}
            onDragOver={e => { if (drag) e.preventDefault(); }}
            onDrop={e => { e.preventDefault(); e.stopPropagation(); if (drag) move(drag, stage, c.id); }}>
            <div className="board-card-meta"><span>{c.subject}</span><GripVertical size={16} aria-hidden="true"/></div>
            <h4>{c.title}</h4>
            {c.due && <p>Due {c.due}</p>}
            {c.notes && <p className="board-card-notes">{c.notes}</p>}
            {c.chapterId && chapters.some(ch => ch.id === c.chapterId) && <Link href={"/chapter/" + c.chapterId + "/"}>Open notes <ArrowUpRight size={14}/></Link>}
            <div className="board-card-actions">
              <label><span className="sr-only">Move {c.title}</span><select value={c.stage} onChange={e => move(c.id, e.target.value as Stage)}>
                {stages.map(s => <option key={s}>{s}</option>)}
              </select></label>
              <button onClick={() => setEditor({ ...c })} aria-label={"Edit " + c.title}>Edit</button>
            </div>
          </article>)}
          {!visible.length && <p className="board-empty">{loaded ? "No cards in this stage." : "Loading cards…"}</p>}
          <button className="board-add" onClick={() => openNew(stage)}><Plus size={16}/> Add card</button>
        </section>;
      })}
    </div>
    <p role="status" className="board-status">{notice}</p>
    {editor && <div className="board-overlay" onMouseDown={e => { if (e.target === e.currentTarget) setEditor(null); }}>
      <div role="dialog" aria-modal="true" aria-labelledby="board-editor-title" className="board-dialog"
        onKeyDown={e => {
          if (e.key === "Escape") setEditor(null);
          if (e.key === "Tab") {
            const els = Array.from(e.currentTarget.querySelectorAll<HTMLElement>("button:not([disabled]),input,select,textarea,a[href]"));
            if (e.shiftKey && document.activeElement === els[0]) { e.preventDefault(); els.at(-1)?.focus(); }
            else if (!e.shiftKey && document.activeElement === els.at(-1)) { e.preventDefault(); els[0]?.focus(); }
          }
        }}>
        <header><h2 id="board-editor-title">{cards.some(c => c.id === editor.id) ? "Edit study card" : "Add study card"}</h2>
          <button aria-label="Close" onClick={() => setEditor(null)}><X size={18}/></button></header>
        <form onSubmit={e => { e.preventDefault(); save(); }}>
          <label>Find a library chapter <span className="board-search"><Search size={17}/><input autoFocus value={query} onChange={e => { setQuery(e.target.value); setPick(""); }} placeholder="Search title or subject"/></span></label>
          {query.trim() && <select aria-label="Choose a chapter" value={pick} onChange={e => {
            setPick(e.target.value); const c = chapters.find(ch => ch.id === e.target.value);
            if (c) setEditor({ ...editor, title: c.title, subject: c.subject, chapterId: c.id });
          }}><option value="">Select a matching chapter</option>{options.map(c => <option value={c.id} key={c.id}>{c.subject} · {c.title}</option>)}</select>}
          {query.trim() && !options.length && <p>No matching chapters. You can enter a custom card below.</p>}
          <label>Card title<input required maxLength={160} value={editor.title} onChange={e => setEditor({ ...editor, title: e.target.value })}/></label>
          <label>Subject<input maxLength={80} value={editor.subject} onChange={e => setEditor({ ...editor, subject: e.target.value })}/></label>
          <div className="board-form-row"><label>Stage<select value={editor.stage} onChange={e => setEditor({ ...editor, stage: e.target.value as Stage })}>{stages.map(s => <option key={s}>{s}</option>)}</select></label>
            <label>Due date<input type="date" value={editor.due} onChange={e => setEditor({ ...editor, due: e.target.value })}/></label></div>
          <label>Study notes<textarea maxLength={2000} value={editor.notes} onChange={e => setEditor({ ...editor, notes: e.target.value })}/></label>
          <div className="board-dialog-actions">
            {cards.some(c => c.id === editor.id) && <button type="button" onClick={() => {
              if (window.confirm("Delete this study card?")) { setCards(prev => prev.filter(c => c.id !== editor.id)); setEditor(null); setNotice("Study card deleted."); }
            }}><Trash2 size={16}/> Delete</button>}
            <button className="board-primary" type="submit"><Check size={16}/> Save card</button>
          </div>
        </form>
      </div>
    </div>}
  </main>;
}
