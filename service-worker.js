/* First-party NEXUS shell cache only.
   Third-party game requests are never intercepted or proxied. */
const CACHE_NAME = "nexus-shell-v8";
const SHELL_FILES = ["./", "./index.html", "./explore.html", "./play.html", "./emulator.html", "./rom-library.html", "./ai.html", "./upload.html", "./apps.json", "./app-loader.js"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL_FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith("nexus-shell-") && key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).catch(() => caches.match(request).then(hit => hit || caches.match("./index.html"))));
    return;
  }
  if (SHELL_FILES.some(path => new URL(path, self.registration.scope).href === url.href)) {
    event.respondWith(caches.match(request).then(hit => hit || fetch(request)));
  }
});
