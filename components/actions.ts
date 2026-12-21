"use client";
import { url } from "../lib/types";
export function saveFile(blob: Blob, name: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
export async function downloadChapter(id: string, ext: string) {
  const r = await fetch(url("/downloads/" + id + "." + ext));
  if (!r.ok) throw Error("Download unavailable");
  saveFile(await r.blob(), id + "." + ext);
}
export async function pack(ids: string[], format: string) {
  if (!ids.length) throw Error("Select at least one chapter");
  if (format === "pdf") {
    const { PDFDocument } = await import("pdf-lib");
    const doc = await PDFDocument.create();
    for (const id of ids) {
      const r = await fetch(url("/downloads/" + id + ".pdf"));
      if (!r.ok) throw Error("PDF unavailable");
      const src = await PDFDocument.load(await r.arrayBuffer());
      const pages = await doc.copyPages(src, src.getPageIndices());
      pages.forEach((p) => doc.addPage(p));
    }
    saveFile(
      new Blob([new Uint8Array(await doc.save())], { type: "application/pdf" }),
      "grid-exam-pack.pdf",
    );
  } else {
    const texts = await Promise.all(
      ids.map(async (id) => {
        const r = await fetch(url("/downloads/" + id + "." + format));
        if (!r.ok) throw Error("File unavailable");
        return r.text();
      }),
    );
    const body =
      format === "html"
        ? '<!doctype html><html><head><meta charset="utf-8"><title>GRID Exam Pack</title></head><body>' +
          texts
            .map(
              (t) =>
                new DOMParser().parseFromString(t, "text/html").body.innerHTML,
            )
            .join("<hr>") +
          "</body></html>"
        : texts.join("\n\n---\n\n");
    saveFile(
      new Blob([body], {
        type: format === "html" ? "text/html" : "text/markdown",
      }),
      "grid-exam-pack." + format,
    );
  }
}
export async function offlineDownload(id: string, images: string[]) {
  if (!("serviceWorker" in navigator))
    throw Error("Offline reading requires a supported browser and HTTPS.");
  const reg = await navigator.serviceWorker.register(url("/sw.js"), {
    scope: url("/"),
  });
  await navigator.serviceWorker.ready;
  const worker = reg.active || navigator.serviceWorker.controller;
  if (!worker) throw Error("Offline service is starting. Try again.");
  const urls = [
    url("/chapter/" + id + "/"),
    ...["pdf", "html", "md"].map((e) => url("/downloads/" + id + "." + e)),
    ...images,
  ];
  await new Promise<void>((resolve, reject) => {
    const ch = new MessageChannel();
    const timer = setTimeout(() => reject(Error("Download timed out")), 120000);
    ch.port1.onmessage = (e) => {
      clearTimeout(timer);
      e.data.ok ? resolve() : reject(Error(e.data.error || "Download failed"));
    };
    worker.postMessage({ type: "SAVE", id, urls }, [ch.port2]);
  });
}
export async function offlineRemove(id: string) {
  const reg = await navigator.serviceWorker.getRegistration(url("/"));
  if (reg?.active) reg.active.postMessage({ type: "REMOVE", id });
}
