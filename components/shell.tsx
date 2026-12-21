"use client";
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
} from "react";
import Link from "next/link";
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
} from "lucide-react";
import { usePathname } from "next/navigation";
import { presets } from "../lib/themes";
import { applyTheme, isDarkColor } from "../lib/apply-theme";
import { isTheme } from "../lib/validation";
import { url, type Theme, type Chapter, type Exam } from "../lib/types";
type State = {
  theme: Theme;
  themes: Theme[];
  lists: Exam[];
  bookmarks: string[];
  progress: Record<string, number>;
  offline: string[];
};
const initial: State = {
  theme: presets[0],
  themes: [],
  lists: [],
  bookmarks: [],
  progress: {},
  offline: [],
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
        ...(parsed.progress &&
        typeof parsed.progress === "object" &&
        !Array.isArray(parsed.progress)
          ? { progress: parsed.progress }
          : {}),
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
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMenu(false);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [search]);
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
          "input, button, a[href]",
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
  const results = query.trim()
    ? index
        .filter((c) =>
          (c.title + " " + c.subject + " " + c.text)
            .toLowerCase()
            .includes(query.toLowerCase().trim()),
        )
        .slice(0, 12)
    : index.slice(0, 5);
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
              {indexStatus === "ready" && !results.length && (
                <p>No chapters found. Try another search.</p>
              )}
            </div>
          </section>
        </div>
      )}
    </Context.Provider>
  );
}
