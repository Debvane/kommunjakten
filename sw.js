const PREFIX = "kommunjakten-";
const CACHE = PREFIX + "b3cbf361b625";
const FILES = ["./", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "icon-maskable-192.png", "icon-maskable-512.png", "manifest.webmanifest"];

self.addEventListener("install", e => e.waitUntil(
  caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" }))))
    .then(() => self.skipWaiting())));

self.addEventListener("activate", e => e.waitUntil(
  caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  const key = req.mode === "navigate" ? "./" : req;
  e.respondWith(caches.open(CACHE).then(c => c.match(key, { ignoreSearch: true })).then(r => r || fetch(req)));
});
