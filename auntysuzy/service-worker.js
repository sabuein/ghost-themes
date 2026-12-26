/*
  service-worker.js: auntysuzy
  Classic worker (registered WITHOUT { type: "module" }); the shared logic lives in
  @sabuein/ghost-pwa, copied into assets/js/vendor/ghost-pwa by `npm run vendor`/`zip`.
  Bump VERSION whenever this file, a precached file or packages/pwa changes.
*/
"use strict";

const VERSION = "v2";

importScripts(`/assets/js/vendor/ghost-pwa/sw-core.js?v=${VERSION}`);

self.GhostPWA.start({
    prefix: "auntysuzy",
    version: VERSION,
    offlineUrl: "/offline/",
    legacyPrefixes: ["abuein-static-", "abuein-runtime-"],
    // Unversioned copies: used as offline fallbacks for any ?v= hash.
    precache: [
        "/app.webmanifest",
        "/assets/css/screen.css",
        "/assets/css/widgets/featured-box.css",
        "/assets/css/widgets/instagram.css",
        "/assets/js/pwa.mjs",
        "/assets/js/vendor/ghost-pwa/register.mjs"
    ]
});