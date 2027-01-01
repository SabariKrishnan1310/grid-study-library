"use client";
import { useEffect, useRef, useState } from "react";
import Link from "./grid-link";
import { SubjectArt } from "./widgets";
import { SubjectCard } from "./subject-drawer";
import {
  ArrowUpRight,
  BookOpen,
  SlidersHorizontal,
  History,
} from "lucide-react";
import { useGrid } from "./shell";
import { readinessValues, type Readiness } from "../lib/study-state";
import type { Chapter, Theme } from "../lib/types";

export function ReadinessChip({ id }: { id: string }) {
  const { state, ready, update } = useGrid();
  return (
    <select
      className="readiness-chip"
      aria-label="Study readiness"
      disabled={!ready}
      value={state.readiness[id] || "Unread"}
      onChange={(e) => {
        const value = e.target.value as Readiness;
        update((s) => ({ ...s, readiness: { ...s.readiness, [id]: value } }));
      }}
    >
      {readinessValues.map((v) => (
        <option key={v}>{v}</option>
      ))}
    </select>
  );
}
export function ResumeStrip({ chapters }: { chapters: Chapter[] }) {
  const { state, ready } = useGrid();
  const chapter = chapters.find((c) => c.id === state.resume?.id);
  if (!ready || !chapter) return null;
  return (
    <section className="resume-strip" aria-label="Resume reading">
      <History size={21} />
      <div>
        <span className="eyebrow">Resume last note</span>
        <strong>{chapter.title}</strong>
        <small>
          {chapter.subject} · {state.theme.name}
        </small>
      </div>
      <Link href={"/chapter/" + chapter.id + "/"}>
        Continue <ArrowUpRight size={16} />
      </Link>
    </section>
  );
}
export function ReadingPreview({ chapter }: { chapter: Chapter }) {
  const { state, ready, update } = useGrid();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [font, setFont] = useState<Theme["font"]>("sans");
  const [size, setSize] = useState(18);
  const [space, setSpace] = useState(1.65);
  useEffect(() => {
    if (!open) return;
    ref.current?.showModal();
    return () => {
      ref.current?.close();
      trigger.current?.focus();
    };
  }, [open]);
  return (
    <>
      <button
        ref={trigger}
        className="preview-trigger"
        disabled={!ready}
        onClick={() => {
          setFont(state.theme.font);
          setSize(state.theme.size);
          setSpace(state.theme.space);
          setOpen(true);
        }}
      >
        <SlidersHorizontal size={15} /> Reading preview
      </button>
      {open && (
        <dialog
          ref={ref}
          className="reading-preview-dialog"
          onCancel={() => setOpen(false)}
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="preview-dialog-head">
            <h2>Reading preview</h2>
            <button onClick={() => setOpen(false)} aria-label="Close preview">
              ✕
            </button>
          </div>
          <p>{chapter.title}</p>
          <label>
            Typeface{" "}
            <select
              value={font}
              onChange={(e) => setFont(e.target.value as Theme["font"])}
            >
              <option value="serif">Serif</option>
              <option value="sans">Sans</option>
              <option value="mono">Mono</option>
            </select>
          </label>
          <label>
            Font size · {size}px{" "}
            <input
              type="range"
              min="14"
              max="28"
              value={size}
              onChange={(e) => setSize(+e.target.value)}
            />
          </label>
          <label>
            Line spacing · {space.toFixed(2)}{" "}
            <input
              type="range"
              min="1.2"
              max="2.4"
              step=".05"
              value={space}
              onChange={(e) => setSpace(+e.target.value)}
            />
          </label>
          <p
            className="sample-reading"
            style={{
              fontFamily:
                font === "serif"
                  ? '"Newsreader", Georgia, serif'
                  : font === "mono"
                    ? '"IBM Plex Mono", monospace'
                    : '"Space Grotesk", system-ui, sans-serif',
              fontSize: size,
              lineHeight: space,
            }}
          >
            <strong>{chapter.title}</strong>
            <br />
            Read with focus. Review the key ideas and make every effort count.
          </p>
          <button
            className="primary"
            onClick={() => {
              update((s) => ({
                ...s,
                theme: {
                  ...s.theme,
                  name: "Personal reading",
                  font,
                  size,
                  space,
                },
              }));
              setOpen(false);
            }}
          >
            Apply reading preferences
          </button>
        </dialog>
      )}
    </>
  );
}
/** Arrow keys and j/k move between visible chapter links without intercepting form controls. */
export function StudyNavigation({ children }: { children: React.ReactNode }) {
  return (
    <div
      onKeyDown={(e) => {
        if (
          !(e.target instanceof HTMLElement) ||
          !e.target.matches("a[data-study-link]")
        )
          return;
        const direction = ["ArrowDown", "ArrowRight", "j"].includes(e.key)
          ? 1
          : ["ArrowUp", "ArrowLeft", "k"].includes(e.key)
            ? -1
            : 0;
        if (!direction) return;
        const links = Array.from(
          e.currentTarget.querySelectorAll<HTMLAnchorElement>(
            "a[data-study-link]",
          ),
        );
        const i = links.indexOf(e.target as HTMLAnchorElement);
        if (i >= 0) {
          e.preventDefault();
          links[(i + direction + links.length) % links.length]?.focus();
        }
      }}
    >
      {children}
    </div>
  );
}
export function HomeNoteCard({ chapter: c }: { chapter: Chapter }) {
  return (
    <div className="note-card study-note-card">
      <Link data-study-link href={"/chapter/" + c.id + "/"}>
        <BookOpen size={20} />
        <span className="eyebrow">
          {c.subject} · Grade {c.grade}
        </span>
        <h3>{c.title}</h3>
        <span className="text-link">
          Read chapter <ArrowUpRight size={15} />
          <kbd>Enter ↵</kbd>
        </span>
      </Link>
      <ReadinessChip id={c.id} />
    </div>
  );
}

export function HomeSubjectCard({
  subject,
  index,
  chapters,
}: {
  subject: string;
  index: number;
  chapters: Chapter[];
}) {
  const { state } = useGrid();
  const readyCount = chapters.filter(
    (c) => state.readiness[c.id] === "Exam-ready",
  ).length;
  const reviewCount = chapters.filter(
    (c) => state.readiness[c.id] === "In review",
  ).length;
  return (
    <SubjectCard subject={subject} index={index} chapters={chapters}>
      <SubjectArt index={index} />
      <div className="subject-info">
        <span className="eyebrow">{chapters.length} resources</span>
        <h3>{subject}</h3>
        <ArrowUpRight size={19} />
        <span className="subject-readiness">
          {readyCount
            ? readyCount + " exam-ready"
            : reviewCount
              ? "In review"
              : "Unread"}
        </span>
      </div>
    </SubjectCard>
  );
}
