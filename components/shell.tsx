"use client";
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
} from "react";
import Link from "./grid-link";
import {
  Search,
  Menu,
  X,
  Sun,
  Moon,
  ArrowUpRight,
  BookOpen,
  Palette,
  Download,
  Library,
  Layers,
  GraduationCap,
  LayoutDashboard,
  Columns3,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { presets } from "../lib/themes";
import { applyTheme, isDarkColor } from "../lib/apply-theme";
import { isTheme } from "../lib/validation";
import {
  validReadiness,
  validResume,
  validProgress,
  validRecent,
  type Readiness,
  type Resume,
} from "../lib/study-state";
import { variant } from "../lib/groups";
import { url, type Theme, type Chapter, type Exam } from "../lib/types";
type State = {
  theme: Theme;
  themes: Theme[];
  lists: Exam[];
  bookmarks: string[];
  progress: Record<string, number>;
  offline: string[];
  readiness: Record<string, Readiness>;
  resume: Resume | null;
  recent: string[];
};
const initial: State = {
  theme: presets[0],
  themes: [],
  lists: [],
  bookmarks: [],
  progress: {},
  offline: [],
  readiness: {},
  resume: null,
  recent: [],
};
const Context = createContext<{
  state: State;
  ready: boolean;
  update: (fn: (s: State) => State) => void;
  search: () => void;
}>({ state: initial, ready: false, update: () => {}, search: () => {} });
export const useGrid = () => useContext(Context);
export function Mark({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 136"
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="3">
        <path d="M60 4 114 35v62l-54 31L6 97V35z M60 4 32 51 M60 4 88 51 M114 35 88 51 M114 97 60 99 6 97 M6 35 32 51" />
        <path d="M60 4v59 M114 97 60 63 6 97" opacity=".35" />
        <path d="M32 51h56L60 100z" />
      </g>
      <circle cx="60" cy="63" r="4.5" fill="currentColor" />
    </svg>
  );
}
const nav = [
  ["Library", "/library/", Library],
  ["Practice", "/practice/", GraduationCap],
  ["Workspace", "/workspace/", LayoutDashboard],
  ["Study board", "/board/", Columns3],
  ["Exam lists", "/exams/", Layers],
  ["Appearance", "/appearance/", Palette],
];
export function Shell({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<State>(initial),
    [ready, setReady] = useState(false),
    [query, setQuery] = useState(""),
    [searchOpen, setSearchOpen] = useState(false),
    [menu, setMenu] = useState(false),
    [index, setIndex] = useState<Chapter[]>([]);
  const pathname = usePathname();
  const dialogRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const [indexStatus, setIndexStatus] = useState<
    "idle" | "loading" | "ready" | "error"
  >("idle");
  const [retry, setRetry] = useState(0);
  const [subjectFacet, setSubjectFacet] = useState("All");
  const [formatFacet, setFormatFacet] = useState("All");
  const [recentOnly, setRecentOnly] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("grid-state-v1");
      const parsed = saved ? JSON.parse(saved) : {};
      setState({
        ...initial,
        theme: matchMedia("(prefers-color-scheme: dark)").matches
          ? presets[0]
          : presets[1],
        ...(Array.isArray(parsed.themes)
          ? { themes: parsed.themes.filter(isTheme) }
          : {}),
        ...(isTheme(parsed.theme) ? { theme: parsed.theme } : {}),
        ...(Array.isArray(parsed.lists)
          ? {
              lists: parsed.lists.filter(
                (l: { id?: unknown; name?: unknown; ids?: unknown }) =>
                  l &&
                  typeof l.id === "string" &&
                  typeof l.name === "string" &&
                  Array.isArray(l.ids) &&
                  l.ids.every((id: unknown) => typeof id === "string"),
              ),
            }
          : {}),
        ...(Array.isArray(parsed.bookmarks)
          ? {
              bookmarks: parsed.bookmarks.filter(
                (id: unknown) => typeof id === "string",
              ),
            }
          : {}),
        ...(Array.isArray(parsed.offline)
          ? {
              offline: parsed.offline.filter(
                (id: unknown) => typeof id === "string",
              ),
            }
          : {}),
        progress: validProgress(parsed.progress),
        readiness: validReadiness(parsed.readiness),
        resume: validResume(parsed.resume),
        recent: validRecent(parsed.recent),
      });
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    applyTheme(state.theme);
  }, [state.theme, ready]);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem("grid-state-v1", JSON.stringify(state));
    } catch {}
  }, [state, ready]);
  const update = useCallback((fn: (s: State) => State) => setState(fn), []);
  const search = useCallback(() => {
    triggerRef.current = document.activeElement as HTMLElement;
    setSearchOpen(true);
    setMenu(false);
  }, []);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        search();
      }
      if (searchOpen && e.altKey && e.key.toLowerCase() === "r") {
        e.preventDefault();
        setRecentOnly((v) => !v);
      }
      if (searchOpen && e.altKey && e.key.toLowerCase() === "s") {
        e.preventDefault();
        dialogRef.current
          ?.querySelector<HTMLSelectElement>(".search-facets select")
          ?.focus();
      }
      if (searchOpen && e.altKey && e.key.toLowerCase() === "f") {
        e.preventDefault();
        dialogRef.current
          ?.querySelectorAll<HTMLSelectElement>(".search-facets select")[1]
          ?.focus();
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMenu(false);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [search, searchOpen]);
  useEffect(() => {
    if (!searchOpen || indexStatus === "ready") return;
    const controller = new AbortController();
    setIndexStatus("loading");
    fetch(url("/search-index.json"), { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw Error("Search index unavailable");
        return response.json();
      })
      .then((data) => {
        setIndex(data);
        setIndexStatus("ready");
      })
      .catch(() => {
        if (!controller.signal.aborted) setIndexStatus("error");
      });
    return () => controller.abort();
  }, [searchOpen, retry]); // Fetch once per opening until the index is ready.
  useEffect(() => {
    if (!searchOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== "Tab") return;
      const controls = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(
          "input, button, select, a[href]",
        ) || [],
      );
      if (!controls.length) return;
      const first = controls[0],
        last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", trapFocus);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", trapFocus);
      triggerRef.current?.focus();
    };
  }, [searchOpen]);
  useEffect(() => {
    setMenu(false);
    setSearchOpen(false);
  }, [pathname]);
  const subjects = [...new Set(index.map((c) => c.subject))].sort();
  const formats = [...new Set(index.map(variant))].sort();
  const results = index
    .filter(
      (c) =>
        (subjectFacet === "All" || c.subject === subjectFacet) &&
        (formatFacet === "All" || variant(c) === formatFacet) &&
        (!recentOnly || state.recent.includes(c.id)) &&
        (c.title + " " + c.subject + " " + c.text)
          .toLowerCase()
          .includes(query.trim().toLowerCase()),
    )
    .sort((a, b) => {
      const rank = (id: string) =>
        state.recent.includes(id) ? state.recent.indexOf(id) : 999;
      return rank(a.id) - rank(b.id);
    })
    .slice(
      0,
      query.trim() ||
        subjectFacet !== "All" ||
        formatFacet !== "All" ||
        recentOnly
        ? 20
        : 5,
    );
  return (
    <Context.Provider value={{ state, ready, update, search }}>
      <header className="topbar">
        <div className="topinner">
          <Link href="/" className="brand">
            <Mark size={33} />
            <span>GRID</span>
            <small>STUDY LIBRARY</small>
          </Link>
          <nav className={menu ? "nav open" : "nav"}>
            {nav.map(([label, href, Icon]) => {
              const I = Icon as typeof Library;
              return (
                <Link
                  key={String(href)}
                  href={String(href)}
                  className={pathname.startsWith(String(href)) ? "active" : ""}
                >
                  <I size={16} />
                  {String(label)}
                </Link>
              );
            })}
          </nav>
          <div className="topactions">
            <button
              className="search-trigger"
              aria-label="Search library ⌘ K"
              onClick={search}
            >
              <Search size={17} />
              <span>Search library</span>
              <kbd>⌘ K</kbd>
            </button>
            <button
              className="iconbutton"
              aria-label="Toggle light and dark"
              onClick={() =>
                update((s) => ({
                  ...s,
                  theme: presets[isDarkColor(s.theme.bg) ? 1 : 0],
                }))
              }
            >
              <Sun size={19} className="sun-icon" />
              <Moon size={19} className="moon-icon" />
            </button>
            <button
              className="iconbutton menu-button"
              aria-label="Toggle navigation"
              aria-expanded={menu}
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>
      {children}
      <footer className="sitefooter">
        <div>
          <Link href="/" className="brand">
            <Mark size={26} />
            <span>GRID</span>
          </Link>
          <p>Knowledge is our foundation. Excellence is our standard.</p>
        </div>
        <div className="footerlinks">
          <Link href="/production/">Production Briefs</Link>
          <Link href="/atlas/">Syllabus Atlas</Link>
          <Link href="/lab/">Formula Atlas</Link>
          <Link href="/papers/">Sample Papers</Link>
          <Link href="/examination/">Examination Hall</Link>
          <Link href="/flashcards/">Flashcards</Link>
          <Link href="/grammar/">Grammar Studio</Link>
          <Link href="/poetry/">Poetry Studio</Link>
          <Link href="/offline/">
            <Download size={15} /> Offline library
          </Link>
          <Link href="/studio/">
            Homepage editor <ArrowUpRight size={15} />
          </Link>
        </div>
      </footer>
      {searchOpen && (
        <div className="overlay" onMouseDown={() => setSearchOpen(false)}>
          <section
            ref={dialogRef}
            className="search-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Search library"
            onMouseDown={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              const target = e.target as HTMLElement;
              const links = Array.from(
                dialogRef.current?.querySelectorAll<HTMLAnchorElement>(
                  "[data-search-result]",
                ) || [],
              );
              if (
                !links.length ||
                !(
                  target.matches("input") ||
                  target.matches("[data-search-result], [data-search-result] *")
                )
              )
                return;
              const current = links.findIndex(
                (link) => link === target || link.contains(target),
              );
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                const next =
                  current < 0
                    ? e.key === "ArrowDown"
                      ? 0
                      : links.length - 1
                    : (current +
                        (e.key === "ArrowDown" ? 1 : -1) +
                        links.length) %
                      links.length;
                links[next]?.focus();
              } else if (e.key === "Enter" && target.matches("input")) {
                e.preventDefault();
                links[0]?.click();
              }
            }}
          >
            <div className="search-input">
              <Search size={22} />
              <input
                aria-label="Search topics, chapters or subjects"
                maxLength={200}
                autoFocus
                placeholder="Search topics, chapters or subjects…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                className="iconbutton"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
              >
                <X size={19} />
              </button>
            </div>
            <div className="search-facets">
              <label>
                Subject{" "}
                <select
                  title="Focus with Alt+S"
                  value={subjectFacet}
                  onChange={(e) => setSubjectFacet(e.target.value)}
                >
                  {["All", ...subjects].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <label>
                Format{" "}
                <select
                  title="Focus with Alt+F"
                  value={formatFacet}
                  onChange={(e) => setFormatFacet(e.target.value)}
                >
                  {["All", ...formats].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <button
                aria-pressed={recentOnly}
                onClick={() => setRecentOnly(!recentOnly)}
                title="Toggle with Alt+R"
              >
                Last opened
              </button>
              <button
                onClick={() => {
                  setSubjectFacet("All");
                  setFormatFacet("All");
                  setRecentOnly(false);
                  setQuery("");
                }}
              >
                Clear filters
              </button>
            </div>
            <div className="results">
              <p className="eyebrow">
                {query.trim() ? "Search results" : "Explore chapters"}
              </p>
              {indexStatus === "loading" && (
                <p role="status">Loading the library index…</p>
              )}
              {indexStatus === "error" && (
                <p role="alert">
                  The search index could not be loaded.{" "}
                  <button onClick={() => setRetry((n) => n + 1)}>Retry</button>
                </p>
              )}
              {indexStatus === "ready" &&
                results.map((c) => (
                  <Link
                    data-search-result
                    key={c.id}
                    href={"/chapter/" + c.id + "/"}
                    onClick={() => {
                      setSearchOpen(false);
                      setQuery("");
                    }}
                  >
                    <BookOpen size={18} />
                    <span>
                      <strong>{c.title}</strong>
                      <small>
                        {c.subject} · Grade {c.grade}
                      </small>
                    </span>
                    <ArrowUpRight size={16} />
                  </Link>
                ))}
              {indexStatus === "ready" && results.length > 0 && (
                <p className="search-key-hint">
                  ↑ ↓ Navigate · Enter Open · Esc Close
                </p>
              )}
              {indexStatus === "ready" && !results.length && (
                <p>
                  {recentOnly && !state.recent.length
                    ? "Open a chapter to build your recent list."
                    : "No chapters found. Try another search."}
                </p>
              )}
            </div>
          </section>
        </div>
      )}
    </Context.Provider>
  );
}
