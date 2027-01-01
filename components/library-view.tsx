"use client";
import { ReadinessChip, ReadingPreview, StudyNavigation } from "./study-tools";
import { useState, useSyncExternalStore } from "react";
import Link from "./grid-link";

import { BookOpen, ArrowUpRight, Search, Bookmark, Layers } from "lucide-react";
import { useGrid } from "./shell";
import { chapterGroups, variant } from "../lib/groups";
import type { Chapter } from "../lib/types";
const getSearch = () => window.location.search;
function subscribeToSearch(listener: () => void) {
  window.addEventListener("popstate", listener);
  window.addEventListener("grid-search-change", listener);
  return () => {
    window.removeEventListener("popstate", listener);
    window.removeEventListener("grid-search-change", listener);
  };
}
export function LibraryView({ chapters }: { chapters: Chapter[] }) {
  const search = useSyncExternalStore(subscribeToSearch, getSearch, () => "");
  const params = new URLSearchParams(search);
  const [query, setQuery] = useState(""),
    [grade, setGrade] = useState("All"),
    [saved, setSaved] = useState(false);
  const { state } = useGrid();
  const subjects = [...new Set(chapters.map((c) => c.subject))].sort(),
    grades = [...new Set(chapters.map((c) => c.grade))].sort();
  const requestedSubject = params.get("subject") || "All";
  const subject = subjects.includes(requestedSubject)
    ? requestedSubject
    : "All";
  function setSubject(value: string) {
    const next = new URLSearchParams(params.toString());
    if (value === "All") next.delete("subject");
    else next.set("subject", value);
    const query = next.size ? "?" + next.toString() : "";
    window.history.pushState(null, "", window.location.pathname + query);
    window.dispatchEvent(new Event("grid-search-change"));
  }
  const filtered = chapters.filter(
    (c) =>
      (subject === "All" || c.subject === subject) &&
      (grade === "All" || String(c.grade) === grade) &&
      (!saved || state.bookmarks.includes(c.id)) &&
      (
        c.title +
        " " +
        c.subject +
        " " +
        c.headings.map((h) => h.text).join(" ")
      )
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const groups = chapterGroups(filtered);
  return (
    <main className="page library-page">
      <div className="page-title">
        <span className="eyebrow">GRID / Resource catalogue</span>
        <h1>{subject === "All" ? "Study Library" : subject}</h1>
        <p>
          {subject === "All"
            ? "Explore the collection by subject and chapter. Every resource is organised for focused study."
            : "Select a chapter and choose the resource that best serves your preparation."}
        </p>
        <div className="catalogue-metrics" aria-label="Catalogue overview">
          <span><strong>{groups.length}</strong> chapters shown</span>
          <span><strong>{filtered.length}</strong> resources shown</span>
        </div>
      </div>
      <div className="subject-tabs" aria-label="Browse subjects">
        {["All", ...subjects].map((s) => (
          <button
            key={s}
            aria-pressed={subject === s}
            className={subject === s ? "selected" : ""}
            onClick={() => setSubject(s)}
          >
            {s === "All" ? "All subjects" : s}
          </button>
        ))}
      </div>
      <div className="filters">
        <label className="field-search">
          <Search size={18} />
          <input
            aria-label="Filter chapters"
            maxLength={200}
            placeholder="Filter chapters"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <select
          aria-label="Grade"
          value={grade}
          onChange={(e) => setGrade(e.target.value)}
        >
          <option>All</option>
          {grades.map((g) => (
            <option key={g} value={g}>
              Grade {g}
            </option>
          ))}
        </select>
        <button
          aria-pressed={saved}
          className={saved ? "selected" : ""}
          onClick={() => setSaved(!saved)}
        >
          <Bookmark size={16} /> Saved
        </button>
      </div>
      <StudyNavigation>
        <div className="chapter-groups">
          {groups.map((g) => (
            <section className="chapter-group" key={g.id}>
              <div className="group-heading">
                <span className="group-icon">
                  <Layers size={19} />
                </span>
                <div>
                  <span className="eyebrow">
                    {g.items[0].subject} · Grade {g.items[0].grade}
                    {g.number ? " · Chapter " + g.number : ""}
                  </span>
                  <h2>{g.title}</h2>
                </div>
              </div>
              <div className="variant-list">
                {g.items.map((c) => (
                  <div className="variant-row" key={c.id}>
                    <Link data-study-link prefetch={false} href={"/chapter/" + c.id + "/"}>
                      <BookOpen size={17} />
                      <span>{variant(c)}</span>
                      <ArrowUpRight size={16} />
                    </Link>
                    <ReadinessChip id={c.id} />
                    <ReadingPreview chapter={c} />
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </StudyNavigation>
      {!groups.length && (
        <div className="catalogue-empty" role="status">
          <strong>No matching chapters</strong>
          <p>Try another subject, grade or search term to find a resource.</p>
          <button
            onClick={() => {
              setQuery("");
              setGrade("All");
              setSaved(false);
              setSubject("All");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </main>
  );
}
