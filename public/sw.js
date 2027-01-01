const ROOT = new URL("./", self.location.href).pathname;
const SHELL_PREFIX = "grid-shell-v2-" + encodeURIComponent(ROOT) + "-";
const SHELL = SHELL_PREFIX + "__GRID_VERSION__";

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const response = await fetch(ROOT + "precache.json", { cache: "no-store" });
    if (!response.ok) throw Error("Precache manifest unavailable");
    const cache = await caches.open(SHELL);
    await cache.addAll(await response.json());
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(SHELL_PREFIX) && key !== SHELL) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (typeof data.id !== "string" || !/^[a-z0-9-]+$/.test(data.id)) return;
  if (data.type === "SAVE") {
    event.waitUntil((async () => {
      const key = "grid-chapter-" + data.id;
      try {
        const cache = await caches.open(key);
        const urls = [...new Set(data.urls.map((item) => new URL(item, self.location.href).href))];
        if (urls.some((item) => new URL(item).origin !== self.location.origin)) throw Error("Only same-origin files can be saved.");
        await cache.addAll(urls);
        event.ports[0]?.postMessage({ ok: true });
      } catch (error) {
        await caches.delete(key);
        event.ports[0]?.postMessage({ ok: false, error: String(error) });
      }
    })());
  }
  if (data.type === "REMOVE") {
    event.waitUntil((async () => {
      try {
        await caches.delete("grid-chapter-" + data.id);
        event.ports[0]?.postMessage({ ok: true });
      } catch (error) {
        event.ports[0]?.postMessage({ ok: false, error: String(error) });
      }
    })());
  }
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    // Navigation and search should pick up new publications while online.
    if (request.mode === "navigate" || new URL(request.url).pathname.endsWith("/search-index.json")) {
      try { return await fetch(request); }
      catch {
        return (await caches.match(request, { ignoreSearch: true })) ||
          new Response("This page is unavailable offline. Open a downloaded chapter.", {
            status: 503, headers: { "Content-Type": "text/plain" },
          });
      }
    }
    return (await caches.match(request)) || fetch(request);
  })());
});
