/*
  service-worker.mjs: starter-kit
  Classic worker (registered WITHOUT { type: "module" }); the shared logic lives in
  @sabuein/ghost-pwa, copied into assets/js/vendor/ghost-pwa by `npm run vendor`/`zip`.
  Bump VERSION whenever this file or packages/pwa changes.
*/
"use strict";

const VERSION = "v6";

importScripts(`/assets/js/vendor/ghost-pwa/sw-core.js?v=${VERSION}`);

self.GhostPWA.start({
    prefix: "starter-kit",
    version: VERSION,
    offlineUrl: "/offline/",
    // Unversioned copies: used as offline fallbacks for any ?v= hash.
    precache: [
        "/app.webmanifest",
        "/assets/css/screen.css",
        "/assets/css/components/animation.css",
        "/assets/css/components/breakpoints.css",
        "/assets/css/components/ghost.css",
        "/assets/css/components/pwa.css",
        "/assets/css/components/reset.css",
        "/assets/js/application.mjs",
        "/assets/js/mods/helpers.mjs",
        "/assets/js/mods/view.mjs",
        "/assets/js/vendor/ghost-pwa/register.mjs",
        "/assets/js/vendor/ui/behaviors.mjs"
    ]
});