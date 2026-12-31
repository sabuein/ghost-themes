/*
  service-worker.mjs: 247lep
  Classic worker (registered WITHOUT { type: "module" }); the shared logic lives in
  @sabuein/ghost-pwa, copied into assets/js/vendor/ghost-pwa by `ghost-theme vendor`/`zip`.
  Bump VERSION whenever this file, a precached file or packages/pwa changes.
*/
"use strict";

const VERSION = "v5";

importScripts(`/assets/js/vendor/ghost-pwa/sw-core.js?v=${VERSION}`);

self.GhostPWA.start({
    prefix: "247lep",
    version: VERSION,
    // Create a Ghost page with the slug "offline".
    offlineUrl: "/offline/",
    // Unversioned copies: used as offline fallbacks for any ?v= hash.
    precache: [
        "/app.webmanifest",
        "/assets/css/screen.css",
        "/assets/css/breakpoints.css",
        "/assets/css/pwa.css",
        "/assets/js/application.mjs",
        "/assets/js/modules/helpers.mjs",
        "/assets/js/modules/view.mjs",
        "/assets/js/vendor/ui/behaviors.mjs"
    ]
});
