"use client";
import { useState, useEffect } from "react";
import { Download, Trash2 } from "lucide-react";
import { useGrid } from "./shell";
import { offlineRemove } from "./actions";
import { url, type Chapter } from "../lib/types";
export function OfflineView({ chapters }: { chapters: Chapter[] }) {
  const { state, update } = useGrid();
  const [available, setAvailable] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    if (!("caches" in window)) {
      setLoading(false);
      return;
    }
    caches
      .keys()
      .then((keys) =>
        setAvailable(
          keys
            .filter((key) => key.startsWith("grid-chapter-"))
            .map((key) => key.slice(13)),
        ),
      )
      .catch(() =>
        setError(
          "Device storage could not be read. Check your browser storage settings.",
        ),
      )
      .finally(() => setLoading(false));
  }, [state.offline]);
  async function remove(id: string) {
    setBusy(id);
    setError("");
    try {
      await offlineRemove(id);
      update((s) => ({
        ...s,
        offline: s.offline.filter((item) => item !== id),
      }));
      setAvailable((items) => items.filter((item) => item !== id));
    } catch {
      setError("The offline copy could not be removed. Please try again.");
    } finally {
      setBusy("");
    }
  }
  return (
    <main className="page">
      <div className="page-title">
        <span className="eyebrow">Device storage</span>
        <h1>Offline library</h1>
        <p>Chapters downloaded on this device.</p>
      </div>
      {loading && <p role="status">Checking device storage…</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !available.length && (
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
          <button disabled={busy === id} onClick={() => remove(id)}>
            <Trash2 size={16} /> Remove
          </button>
        </div>
      ))}
    </main>
  );
}
