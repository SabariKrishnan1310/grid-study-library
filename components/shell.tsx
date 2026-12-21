"use client";
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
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
  update: (fn: (s: State) => State) => void;
  search: () => void;
}>({ state: initial, update: () => {}, search: () => {} });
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
  useEffect(() => {
    try {
      const saved = localStorage.getItem("grid-state-v1");
      const parsed = saved ? JSON.parse(saved) : {};
      setState({
        ...initial,
        theme: matchMedia("(prefers-color-scheme: dark)").matches
          ? presets[0]
          : presets[1],
        ...parsed,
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
    if (searchOpen && !index.length)
      fetch(url("/search-index.json"))
        .then((r) => r.json())
        .then(setIndex)
        .catch(() => setIndex([]));
  }, [searchOpen, index.length]);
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
    <Context.Provider value={{ state, update, search }}>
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
            <button className="search-trigger" onClick={search}>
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
            className="search-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Search library"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="search-input">
              <Search size={22} />
              <input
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
                {query ? "Search results" : "Explore chapters"}
              </p>
              {results.map((c) => (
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
              {!results.length && <p>No chapters found. Try another search.</p>}
            </div>
          </section>
        </div>
      )}
    </Context.Provider>
  );
}
