"use client";
import { useState, useEffect } from "react";
import { Download, Trash2 } from "lucide-react";
import { useGrid } from "./shell";
import { offlineRemove } from "./actions";
import { url, type Chapter } from "../lib/types";
export function OfflineView({ chapters }: { chapters: Chapter[] }) {
  const { state, update } = useGrid();
  const [available, setAvailable] = useState<string[]>([]);
  useEffect(() => {
    if ("caches" in window)
      caches
        .keys()
        .then((keys) =>
          setAvailable(
            keys
              .filter((k) => k.startsWith("grid-chapter-"))
              .map((k) => k.slice(13)),
          ),
        );
  }, [state.offline]);
  return (
    <main className="page">
      <div className="page-title">
        <span className="eyebrow">Device storage</span>
        <h1>Offline library</h1>
        <p>Chapters downloaded on this device.</p>
      </div>
      {!available.length && (
        <p>
          No offline chapters yet. Open a chapter and choose Download offline.
        </p>
      )}
      {available.map((id) => (
        <div className="collection-row" key={id}>
          <Download size={18} />
          <a href={url("/chapter/" + id + "/")}>
            {chapters.find((c) => c.id === id)?.title || id}
          </a>
          <button
            onClick={async () => {
              await offlineRemove(id);
              update((s) => ({
                ...s,
                offline: s.offline.filter((x) => x !== id),
              }));
              setAvailable((a) => a.filter((x) => x !== id));
            }}
          >
            <Trash2 size={16} /> Remove
          </button>
        </div>
      ))}
    </main>
  );
}
