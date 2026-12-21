"use client";
import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { BookOpen, ArrowUpRight, Search, Bookmark, Layers } from "lucide-react";
import { useGrid } from "./shell";
import { chapterGroups, variant } from "../lib/groups";
import type { Chapter } from "../lib/types";
export function LibraryView({ chapters }: { chapters: Chapter[] }) {
  const params = useSearchParams();
  const [subject, setSubject] = useState(params.get("subject") || "All"),
    [query, setQuery] = useState(""),
    [grade, setGrade] = useState("All"),
    [saved, setSaved] = useState(false);
  const { state } = useGrid();
  const subjects = [...new Set(chapters.map((c) => c.subject))].sort(),
    grades = [...new Set(chapters.map((c) => c.grade))].sort();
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
        .includes(query.toLowerCase()),
  );
  const groups = chapterGroups(filtered);
  return (
    <main className="page library-page">
      <div className="page-title">
        <h1>{subject === "All" ? "Study Library" : subject}</h1>
        <p>
          {subject === "All"
            ? "Explore the collection by subject and chapter. Every resource is organised for focused study."
            : "Select a chapter and choose the resource that best serves your preparation."}
        </p>
      </div>
      <div className="subject-tabs" aria-label="Browse subjects">
        {["All", ...subjects].map((s) => (
          <button
            key={s}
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
          className={saved ? "selected" : ""}
          onClick={() => setSaved(!saved)}
        >
          <Bookmark size={16} /> Saved
        </button>
      </div>
      <p className="eyebrow">
        {groups.length} chapters · {filtered.length} resources
      </p>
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
                <Link href={"/chapter/" + c.id + "/"} key={c.id}>
                  <BookOpen size={17} />
                  <span>{variant(c)}</span>
                  <ArrowUpRight size={16} />
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
      {!groups.length && (
        <p>
          No chapters match these filters. Try another subject or search term.
        </p>
      )}
    </main>
  );
}
