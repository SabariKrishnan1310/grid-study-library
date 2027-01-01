"use client";
import { useEffect, useState } from "react";
import Link from "./grid-link";
import {
  CalendarDays,
  BookOpen,
  Target,
  NotebookPen,
  Download,
} from "lucide-react";
import { useGrid } from "./shell";
import { chapterGroups } from "../lib/groups";
import { questions } from "../lib/practice-data";
import type { Chapter } from "../lib/types";
type Plan = {
  examDate: string;
  subject: string;
  minutes: number;
  done: string[];
  notes: string;
};
const empty: Plan = {
  examDate: "",
  subject: "All",
  minutes: 30,
  done: [],
  notes: "",
};
function parsePlan(value: unknown): Plan {
  if (!value || typeof value !== "object") return empty;
  const p = value as Record<string, unknown>;
  return {
    examDate:
      typeof p.examDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(p.examDate)
        ? p.examDate
        : "",
    subject:
      typeof p.subject === "string" && p.subject.length < 100
        ? p.subject
        : "All",
    minutes:
      typeof p.minutes === "number" && p.minutes >= 5 && p.minutes <= 180
        ? p.minutes
        : 30,
    done: Array.isArray(p.done)
      ? p.done
          .filter((x): x is string => typeof x === "string" && x.length < 200)
          .slice(0, 500)
      : [],
    notes: typeof p.notes === "string" ? p.notes.slice(0, 20000) : "",
  };
}
export function Workspace({ chapters }: { chapters: Chapter[] }) {
  const { state, ready } = useGrid();
  const [plan, setPlan] = useState<Plan>(empty);
  const [loaded, setLoaded] = useState(false);
  const [today, setToday] = useState("");
  const [notice, setNotice] = useState("");
  const [attempts, setAttempts] = useState<
    { id: string; correct: boolean; at: number }[]
  >([]);
  useEffect(() => {
    try {
      setPlan(
        parsePlan(
          JSON.parse(localStorage.getItem("grid-workspace-v1") || "null"),
        ),
      );
    } catch {}
    try {
      const raw = JSON.parse(localStorage.getItem("grid-practice-v1") || "{}");
      if (Array.isArray(raw.attempts))
        setAttempts(
          raw.attempts
            .filter(
              (a: { id?: unknown; correct?: unknown; at?: unknown }) =>
                a &&
                typeof a.id === "string" &&
                typeof a.correct === "boolean" &&
                Number.isFinite(a.at),
            )
            .slice(-2000),
        );
    } catch {}
    const d = new Date();
    setToday(
      [
        d.getFullYear(),
        String(d.getMonth() + 1).padStart(2, "0"),
        String(d.getDate()).padStart(2, "0"),
      ].join("-"),
    );
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded)
      try {
        localStorage.setItem("grid-workspace-v1", JSON.stringify(plan));
      } catch {}
  }, [plan, loaded]);
  const subjects = [...new Set(chapters.map((c) => c.subject))].sort();
  const groups = chapterGroups(
    chapters.filter(
      (c) => plan.subject === "All" || c.subject === plan.subject,
    ),
  );
  const tasks = groups
    .map((g) => ({
      id: g.id,
      chapter: g.items[0],
      title: g.title,
      rank: g.items.some((c) => state.readiness[c.id] === "Exam-ready")
        ? 2
        : g.items.some((c) => state.readiness[c.id] === "In review")
          ? 0
          : 1,
    }))
    .sort((a, b) => a.rank - b.rank || a.title.localeCompare(b.title))
    .slice(0, Math.floor(plan.minutes / 10));
  const readyCount = chapters.filter(
    (c) => state.readiness[c.id] === "Exam-ready",
  ).length;
  const reviewed = chapters.filter(
    (c) => state.readiness[c.id] === "In review",
  ).length;
  const days =
    plan.examDate && today
      ? Math.round((Date.parse(plan.examDate) - Date.parse(today)) / 86400000)
      : null;
  const latest = new Map(attempts.map((a) => [a.id, a]));
  const mistakes = questions.filter((q) => latest.get(q.id)?.correct === false);
  const accuracy = attempts.length
    ? Math.round(
        (100 * attempts.filter((a) => a.correct).length) / attempts.length,
      )
    : null;
  const patch = (p: Partial<Plan>) => setPlan((s) => ({ ...s, ...p }));
  function exportNotes() {
    const blob = new Blob([plan.notes], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "grid-personal-notebook.md";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNotice("Notebook exported.");
  }
  return (
    <main className="page study-workspace">
      <div className="page-title">
        <span className="eyebrow">My workspace</span>
        <h1>Study Command Centre</h1>
        <p>
          Plan your preparation, track your own progress and return to the work
          that matters.
        </p>
      </div>
      <Link className="board-workspace-link" href="/board/">Open your personal study board →</Link>
      <div className="study-panel-grid">
        <section className="study-panel">
          <Target size={22} />
          <h2>Preparation overview</h2>
          <p>
            {ready
              ? "Your locally saved readiness selections."
              : "Loading your workspace…"}
          </p>
          <div className="workspace-stats">
            <div>
              <strong>{readyCount}</strong>
              <span>Exam-ready</span>
            </div>
            <div>
              <strong>{reviewed}</strong>
              <span>In review</span>
            </div>
            <div>
              <strong>{chapters.length - readyCount - reviewed}</strong>
              <span>Unread</span>
            </div>
          </div>
          <Link className="text-link" href="/atlas/">
            Explore syllabus atlas →
          </Link>
        </section>
        <section className="study-panel">
          <CalendarDays size={22} />
          <h2>Examination planner</h2>
          <label>
            Exam date
            <input
              type="date"
              value={plan.examDate}
              onChange={(e) => patch({ examDate: e.target.value })}
            />
          </label>
          <label>
            Subject
            <select
              value={subjects.includes(plan.subject) ? plan.subject : "All"}
              onChange={(e) => patch({ subject: e.target.value, done: [] })}
            >
              {["All", ...subjects].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label>
            Study minutes
            <select
              value={plan.minutes}
              onChange={(e) => patch({ minutes: +e.target.value })}
            >
              {[10, 20, 30, 45, 60, 90, 120, 180].map((n) => (
                <option key={n} value={n}>
                  {n} minutes
                </option>
              ))}
            </select>
          </label>
          <p role="status">
            {days === null
              ? "Set an exam date to see your countdown."
              : days < 0
                ? "Exam date has passed."
                : days === 0
                  ? "Exam day is today."
                  : days + " days remaining."}
          </p>
        </section>
      </div>
      <section className="study-panel">
        <h2>Study plan</h2>
        <p>Suggested ten-minute chapter blocks, with topics in review first.</p>
        {tasks.map((t) => (
          <div className="workspace-task" key={t.id}>
            <label>
              <input
                type="checkbox"
                checked={plan.done.includes(t.id)}
                onChange={(e) =>
                  patch({
                    done: e.target.checked
                      ? [...plan.done, t.id]
                      : plan.done.filter((x) => x !== t.id),
                  })
                }
              />{" "}
              {t.title}
            </label>
            <Link href={"/chapter/" + t.chapter.id + "/"}>
              Open <BookOpen size={16} />
            </Link>
          </div>
        ))}
        {!tasks.length && <p>No chapters match this selection.</p>}
      </section>
      <section className="study-panel">
        <Target size={22} />
        <h2>Progress Observatory</h2>
        <div className="workspace-stats">
          <div>
            <strong>{attempts.length}</strong>
            <span>Practice attempts</span>
          </div>
          <div>
            <strong>{accuracy === null ? "—" : accuracy + "%"}</strong>
            <span>Recorded accuracy</span>
          </div>
          <div>
            <strong>{mistakes.length}</strong>
            <span>To revisit</span>
          </div>
        </div>
        <h3>Mistake Ledger</h3>
        {mistakes.length ? (
          mistakes.map((q) => (
            <div className="workspace-task" key={q.id}>
              <div>
                <strong>{q.topic}</strong>
                <p>{q.prompt}</p>
                <details>
                  <summary>Review answer</summary>
                  <p>
                    {q.answer} · {q.explanation}
                  </p>
                </details>
              </div>
              <Link href={"/chapter/" + q.chapter + "/"}>Chapter ↗</Link>
            </div>
          ))
        ) : (
          <p>
            Incorrect answers from your latest practice attempts will appear
            here.
          </p>
        )}
        <Link className="text-link" href="/practice/">
          Continue practice →
        </Link>
      </section>
      <section className="study-panel">
        <NotebookPen size={22} />
        <h2>Personal notebook</h2>
        <p>Saved in this browser. Export a copy for your own records.</p>
        <textarea
          aria-label="Personal notebook"
          maxLength={20000}
          value={plan.notes}
          onChange={(e) => patch({ notes: e.target.value })}
          placeholder="Write your study notes…"
        />
        <button onClick={exportNotes}>
          <Download size={16} /> Export Markdown
        </button>
        <p role="status">{notice}</p>
      </section>
      <div className="toolbar-actions">
        <Link href="/practice/">Question Bank →</Link>
        <Link href="/flashcards/">Flashcards →</Link>
        <Link href="/offline/">Offline library →</Link>
      </div>
    </main>
  );
}
