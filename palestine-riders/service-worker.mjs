/*
  service-worker.mjs: palestine-riders
  Classic worker (registered WITHOUT { type: "module" }); the shared logic lives in
  @sabuein/ghost-pwa, copied into assets/js/vendor/ghost-pwa by `npm run vendor`/`zip`.
  Bump VERSION whenever this file or packages/pwa changes.
*/
"use strict";

const VERSION = "v3";

importScripts(`/assets/js/vendor/ghost-pwa/sw-core.js?v=${VERSION}`);

self.GhostPWA.start({
    prefix: "palestine-riders",
    version: VERSION,
    takeOver: true,
    offlineUrl: "/offline/",
    // Unversioned copies: used as offline fallbacks for any ?v= hash.
    precache: [
        "/app.webmanifest",
        "/assets/css/screen.css",
        "/assets/js/application.mjs",
        "/assets/js/mods/navigation.mjs",
        "/assets/js/mods/helpers.mjs",
        "/assets/js/vendor/ghost-pwa/register.mjs"
    ]
});