const CACHE = "wavinair-v10";

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(["./", "./index.html", "./manifest.json", "./logo.png", "./icon-192.png", "./icon-512.png"])));
  self.skipWaiting();
});

self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

// use the saved copy first; otherwise download it and save it
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const saved = await cache.match(e.request);
    if (saved) return saved;
    const fresh = await fetch(e.request);
    if (fresh.ok) cache.put(e.request, fresh.clone());
    return fresh;
  }));
});
