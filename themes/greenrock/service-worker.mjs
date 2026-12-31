/*
  service-worker.mjs: greenrock
  Classic worker (registered WITHOUT { type: "module" }); the shared logic lives in
  @sabuein/ghost-pwa, copied into assets/js/vendor/ghost-pwa by `ghost-theme vendor`/`zip`.
  Bump VERSION whenever this file, a precached file or packages/pwa changes.
*/
"use strict";

const VERSION = "v5";

importScripts(`/assets/js/vendor/ghost-pwa/sw-core.js?v=${VERSION}`);

self.GhostPWA.start({
    prefix: "greenrock",
    version: VERSION,
    // Create a Ghost page with the slug "offline".
    offlineUrl: "/offline/",
    // Unversioned copies: used as offline fallbacks for any ?v= hash.
    precache: [
        "/app.webmanifest",
        "/assets/css/layers/reset.css",
        "/assets/css/layers/base.css",
        "/assets/css/layers/ghost.css",
        "/assets/css/layers/custom.css",
        "/assets/css/layers/utilities.css",
        "/assets/css/layers/pwa.css",
        "/assets/css/layers/media.css",
        "/assets/css/screen.css",
        "/assets/js/application.mjs",
        "/assets/js/mods/helpers.mjs",
        "/assets/js/mods/view.mjs",
        "/assets/js/vendor/ui/behaviors.mjs"
    ]
});
