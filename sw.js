// Lets phones install the page as an app. It never caches anything,
// so every open always loads the latest version from GitHub.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
