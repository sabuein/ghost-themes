/*
  service-worker.mjs: starter-kit
  Classic worker (registered WITHOUT { type: "module" }); the shared logic lives in
  @sabuein/ghost-pwa, copied into assets/js/vendor/ghost-pwa by `npm run vendor`/`zip`.
  Bump VERSION whenever this file or packages/pwa changes.
*/
"use strict";

const VERSION = "v12";

importScripts(`/assets/js/vendor/ghost-pwa/sw-core.js?v=${VERSION}`);

self.GhostPWA.start({
    prefix: "starter-kit",
    version: VERSION,
    offlineUrl: "/offline/",
    // Unversioned copies: used as offline fallbacks for any ?v= hash.
    precache: [
        "/app.webmanifest",
        "/assets/css/screen.css",
        "/assets/fonts/ibm-plex-sans-arabic-latin-400.woff2",
        "/assets/fonts/ibm-plex-sans-arabic-latin-600.woff2",
        "/assets/fonts/ibm-plex-sans-arabic-arabic-400.woff2",
        "/assets/fonts/ibm-plex-sans-arabic-arabic-600.woff2",
        "/assets/js/application.mjs",
        "/assets/js/vendor/ghost-pwa/register.mjs",
        "/assets/js/vendor/ui/behaviors.mjs"
    ]
});