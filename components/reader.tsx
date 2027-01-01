"use client";
import { useEffect, useRef, useState } from "react";
import Link from "./grid-link";
import { ProbabilityLab } from "./probability-lab";
import {
  ArrowLeft,
  Bookmark,
  Download,
  Printer,
  BookOpen,
  Maximize2,
  Palette,
  WifiOff,
  Columns3,
  ListTree,
} from "lucide-react";
import { useGrid } from "./shell";
import { downloadChapter, offlineDownload, offlineRemove } from "./actions";
import { url, type Chapter } from "../lib/types";
export function Reader({
  chapter: c,
  children,
}: {
  chapter: Chapter;
  children: React.ReactNode;
}) {
  const { state, ready, update } = useGrid();
  const [focus, setFocus] = useState(false),
    [notice, setNotice] = useState(""),
    [busy, setBusy] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const exportMenu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const closeOutside = (event: PointerEvent) => {
      if (exportMenu.current?.open && !exportMenu.current.contains(event.target as Node))
        exportMenu.current.open = false;
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && exportMenu.current?.open) {
        exportMenu.current.open = false;
        exportMenu.current.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);
  const [activeHeading, setActiveHeading] = useState("");
  const progress = state.progress[c.id] || 0;
  useEffect(() => {
    let frame = 0;
    const refresh = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        let current = "";
        for (const heading of c.headings) {
          const target = document.getElementById(heading.id);
          if (target && target.getBoundingClientRect().top <= 145) current = heading.id;
        }
        setActiveHeading(current);
      });
    };
    refresh();
    window.addEventListener("scroll", refresh, { passive: true });
    window.addEventListener("resize", refresh);
    return () => {
      window.removeEventListener("scroll", refresh);
      window.removeEventListener("resize", refresh);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [c.headings]);
  useEffect(() => {
    if (!ready) return;
    update((s) => ({
      ...s,
      resume: { id: c.id, opened: Date.now() },
      recent: [c.id, ...s.recent.filter((id) => id !== c.id)].slice(0, 20),
    }));
  }, [c.id, ready, update]);
  useEffect(() => {
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const pct = Math.max(
        0,
        Math.min(
          100,
          Math.round(
            ((window.scrollY - top + window.innerHeight) /
              Math.max(1, el.offsetHeight)) *
              100,
          ),
        ),
      );
      update((s) =>
        s.progress[c.id] === pct
          ? s
          : { ...s, progress: { ...s.progress, [c.id]: pct } },
      );
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [c.id, update]);
  useEffect(() => {
    const article = ref.current;
    if (!article) return;
    const equations = Array.from(
      article.querySelectorAll<HTMLElement>(".grid-math, .chapter-content pre"),
    );
    const updateFocus = () => {
      for (const equation of equations) {
        if (equation.scrollWidth > equation.clientWidth + 1) {
          equation.tabIndex = 0;
          equation.setAttribute("role", "region");
          equation.setAttribute("aria-label", equation.tagName === "PRE" ? "Scrollable code example" : "Scrollable equation");
        } else {
          equation.removeAttribute("tabindex");
          equation.removeAttribute("role");
          equation.removeAttribute("aria-label");
        }
      }
    };
    const observer = new ResizeObserver(updateFocus);
    observer.observe(article);
    for (const equation of equations) observer.observe(equation);
    updateFocus();
    document.fonts.ready.then(updateFocus);
    return () => observer.disconnect();
  }, [c.id]);
  const toggleBookmark = () =>
    update((s) => ({
      ...s,
      bookmarks: s.bookmarks.includes(c.id)
        ? s.bookmarks.filter((x) => x !== c.id)
        : [...s.bookmarks, c.id],
    }));
  async function saveOffline() {
    setBusy(true);
    try {
      if (state.offline.includes(c.id)) {
        await offlineRemove(c.id);
        update((s) => ({ ...s, offline: s.offline.filter((x) => x !== c.id) }));
        setNotice("Offline copy removed");
      } else {
        const imgs = Array.from(ref.current?.querySelectorAll("img") || []).map(
          (i) => i.src,
        );
        await offlineDownload(c.id, imgs, c.originalPdf);
        update((s) => ({ ...s, offline: [...new Set([...s.offline, c.id])] }));
        setNotice("Chapter saved for offline reading");
      }
    } catch (e) {
      setNotice(String(e));
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className={"reader-page " + (focus ? "focus-mode" : "")}>
      <div className="reader-toolbar no-print">
        <Link href="/library/" className="text-link">
          <ArrowLeft size={17} /> Library
        </Link>
        <div className="toolbar-actions">
          <button
            disabled={!ready}
            onClick={toggleBookmark}
            aria-label="Save chapter"
            aria-pressed={state.bookmarks.includes(c.id)}
            className={state.bookmarks.includes(c.id) ? "selected" : ""}
          >
            <Bookmark size={16} />{" "}
            {state.bookmarks.includes(c.id) ? "Saved" : "Save"}
          </button>
          <Link className="reader-board-link" href={"/board/?chapter=" + encodeURIComponent(c.id)}><Columns3 size={16}/> Study board</Link>
          <button
            disabled={!ready}
            onClick={() => setFocus(!focus)}
            aria-pressed={focus}
          >
            <Maximize2 size={16} /> {focus ? "Exit focus" : "Reading mode"}
          </button>
          <button
            disabled={!ready}
            onClick={() => {
              window.open(
                c.originalPdf
                  ? url("/archive/" + encodeURIComponent(c.originalPdf))
                  : url("/downloads/" + c.id + ".pdf"),
                "_blank",
                "noopener,noreferrer",
              );
            }}
          >
            <Printer size={16} /> {c.originalPdf ? "Print original PDF" : "Print editorial PDF"}
          </button>
          <details className="download-menu" ref={exportMenu}>
            <summary>
              <Download size={16} /> Export
            </summary>
            <div>
              {["pdf", "html", "md"].map((ext) => (
                <button
                  key={ext}
                  disabled={!ready}
                  onClick={() =>
                    downloadChapter(c.id, ext).catch((e) =>
                      setNotice(String(e)),
                    )
                  }
                >
                  {ext === "md" ? "Markdown" : ext.toUpperCase()}
                </button>
              ))}
            </div>
          </details>
        </div>
      </div>
      <div className="reader-layout">
        <details className="mobile-contents no-print">
          <summary>On this page</summary>
          <nav aria-label="Chapter outline">
            {c.headings.map((h) => (
              <a
                key={h.id}
                href={"#" + h.id}
                onClick={(event) =>
                  event.currentTarget
                    .closest("details")
                    ?.removeAttribute("open")
                }
              >
                {h.text}
              </a>
            ))}
          </nav>
        </details>
        <aside className="contents no-print">
          <div className="outline-heading">
            <ListTree size={17} aria-hidden="true" />
            <span>On this page</span>
          </div>
          <div className="outline-progress" aria-label={"Reading progress " + progress + "%"}>
            <span>Reading progress</span><strong>{progress}%</strong>
            <div className="outline-track"><i style={{ width: progress + "%" }} /></div>
          </div>
          {c.headings.map((h) => (
            <a
              key={h.id}
              href={"#" + h.id}
              aria-current={activeHeading === h.id ? "location" : undefined}
              className={h.level > 2 ? "subheading" : ""}
            >
              {h.text}
            </a>
          ))}
          <Link href="/appearance/" className="text-link">
            <Palette size={16} /> Appearance Studio
          </Link>
        </aside>
        <article className="reading-paper" ref={ref}>
          <div className="chapter-heading">
            <span className="eyebrow">
              {c.subject} · Grade {c.grade} · {c.kind || "Notes"}
            </span>
            <h1>{c.title}</h1>
            <div className="reader-rule" />
          </div>
          {children}
          {(/^(grade-9-maths-probability-reviewed-grid|grade-9-probability-guided)-(academic|revision|recall)$/).test(c.id) && (
            <ProbabilityLab key={c.id} />
          )}
          <div className="reader-end no-print">
            <BookOpen size={19} />
            <span>Resource complete</span>
            <button disabled={!ready || busy} onClick={saveOffline}>
              <WifiOff size={16} />
              {busy
                ? "Downloading…"
                : state.offline.includes(c.id)
                  ? "Remove offline copy"
                  : "Download offline"}
            </button>
          </div>
          {c.archive && (
            <p className="no-print">
              <a
                href={url("/archive/" + encodeURIComponent(c.archive))}
                download={c.archive}
                className="text-link"
              >
                Download original source <Download size={15} />
              </a>
            </p>
          )}
        </article>
      </div>
      {notice && (
        <button className="toast no-print" onClick={() => setNotice("")}>
          {notice} · Dismiss
        </button>
      )}
    </main>
  );
}
