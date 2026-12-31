/* =========================================================
   GIZ ON D GO — lightweight cache-first app-shell Service Worker
   Bump CACHE_NAME whenever you update menu prices, code, or photos.
   ========================================================= */

const CACHE_NAME = "giz-on-d-go-v3";

const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./index.css",
  "./app.js",
  "./manifest.webmanifest",
  "./assets/gizdodo-480.webp",
  "./assets/gizdodo-800.webp",
  "./assets/gizdodo.jpg",
  "./assets/peppered-gizzard-480.webp",
  "./assets/peppered-gizzard-800.webp",
  "./assets/peppered-gizzard.jpg",
  "./assets/suya-giz-sticks-480.webp",
  "./assets/suya-giz-sticks-800.webp",
  "./assets/suya-giz-sticks.jpg",
  "./assets/giz-jollof-combo-480.webp",
  "./assets/giz-jollof-combo-800.webp",
  "./assets/giz-jollof-combo.jpg",
  "./assets/pack-mini-480.webp",
  "./assets/pack-mini-800.webp",
  "./assets/pack-mini.jpg",
  "./assets/pack-regular-480.webp",
  "./assets/pack-regular-800.webp",
  "./assets/pack-regular.jpg",
  "./assets/pack-bigboy-480.webp",
  "./assets/pack-bigboy-800.webp",
  "./assets/pack-bigboy.jpg",
  "./assets/pack-party-480.webp",
  "./assets/pack-party-800.webp",
  "./assets/pack-party.jpg",
  "./assets/suya-mini-480.webp",
  "./assets/suya-mini-800.webp",
  "./assets/suya-mini.jpg",
  "./assets/suya-regular-480.webp",
  "./assets/suya-regular-800.webp",
  "./assets/suya-regular.jpg",
  "./assets/suya-bigboy-480.webp",
  "./assets/suya-bigboy-800.webp",
  "./assets/suya-bigboy.jpg",
  "./assets/suya-party-480.webp",
  "./assets/suya-party-800.webp",
  "./assets/suya-party.jpg",
  "./assets/apple-touch-icon.png",
  "./assets/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;

      return fetch(request)
        .then((response) => {
          if (response && response.status === 200 && response.type === "basic") {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => {
          if (request.mode === "navigate") {
            return caches.match("./index.html");
          }
          return new Response("Offline", {
            status: 503,
            statusText: "Service Unavailable",
            headers: { "Content-Type": "text/plain; charset=utf-8" },
          });
        });
    })
  );
});
