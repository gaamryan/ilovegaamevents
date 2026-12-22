// Retires the old ilovegaam.com app's offline service worker (vite-plugin-pwa, Dec 2026 rebuild).
// Browsers that still have it check /sw.js for updates; this version clears its caches,
// unregisters itself and reloads open tabs so they get the live site.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) await caches.delete(key);
    await self.registration.unregister();
    for (const client of await self.clients.matchAll({ type: "window" })) client.navigate(client.url);
  })());
});
