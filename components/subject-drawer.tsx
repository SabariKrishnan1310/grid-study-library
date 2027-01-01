"use client";
import { useEffect, useRef, useState } from "react";
import Link from "./grid-link";
import { ArrowUpRight, BookOpen, X } from "lucide-react";
import { chapterGroups, variant } from "../lib/groups";
import type { Chapter } from "../lib/types";
import { ReadinessChip, ReadingPreview } from "./study-tools";

export function SubjectDrawer({
  subject,
  chapters,
  onClose,
}: {
  subject: string;
  chapters: Chapter[];
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = dialog.current;
    const previous = document.activeElement as HTMLElement | null;
    el?.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      el?.close();
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      className="subject-drawer"
      aria-label={subject + " resources"}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="drawer-inner">
        <header className="drawer-heading">
          <div>
            <span className="eyebrow">Subject archive</span>
            <h2>{subject}</h2>
            <p>{chapters.length} study resources</p>
          </div>
          <button
            className="iconbutton"
            aria-label="Close subject drawer"
            onClick={onClose}
          >
            <X size={19} />
          </button>
        </header>
        <Link
          className="text-link"
          href={"/library/?subject=" + encodeURIComponent(subject)}
          onClick={onClose}
        >
          View subject in library <ArrowUpRight size={16} />
        </Link>
        <div className="drawer-chapters">
          {chapterGroups(chapters).map((g) => (
            <section key={g.id} className="drawer-chapter">
              <span className="eyebrow">
                {g.number ? "Chapter " + g.number : "Chapter resources"}
              </span>
              <h3>{g.title}</h3>
              {g.items.map((c) => (
                <div className="drawer-variant" key={c.id}>
                  <Link href={"/chapter/" + c.id + "/"} onClick={onClose}>
                    <BookOpen size={16} />
                    {variant(c)} <ArrowUpRight size={15} />
                  </Link>
                  <ReadinessChip id={c.id} />
                  <ReadingPreview chapter={c} />
                </div>
              ))}
            </section>
          ))}
        </div>
      </div>
    </dialog>
  );
}
export function SubjectCard({
  subject,
  index,
  chapters,
  children,
}: {
  subject: string;
  index: number;
  chapters: Chapter[];
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Link
        data-study-link
        className={"subject-card art-" + (index % 5)}
        href={"/library/?subject=" + encodeURIComponent(subject)}
        onClick={(e) => {
          if (
            e.button === 0 &&
            !e.metaKey &&
            !e.ctrlKey &&
            !e.shiftKey &&
            !e.altKey
          ) {
            e.preventDefault();
            setOpen(true);
          }
        }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty("--mx", e.clientX - r.left + "px");
          e.currentTarget.style.setProperty("--my", e.clientY - r.top + "px");
        }}
      >
        {children}
      </Link>
      {open && (
        <SubjectDrawer
          subject={subject}
          chapters={chapters}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}
