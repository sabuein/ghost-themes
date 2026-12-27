/*
  service-worker.mjs: palestine-riders
  Classic worker (registered WITHOUT { type: "module" }); the shared logic lives in
  @sabuein/ghost-pwa, copied into assets/js/vendor/ghost-pwa by `npm run vendor`/`zip`.
  Bump VERSION whenever this file or packages/pwa changes.
*/
"use strict";

const VERSION = "v5";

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
        "/assets/css/components/app.css",
        "/assets/css/components/content-body-typography.css",
        "/assets/css/components/content-panel.css",
        "/assets/css/components/ghost.css",
        "/assets/css/components/home-grid.css",
        "/assets/css/components/main.css",
        "/assets/css/components/reset.css",
        "/assets/css/components/responsive.css",
        "/assets/css/components/scrollbar-global.css",
        "/assets/css/components/sidebar.css",
        "/assets/js/application.mjs",
        "/assets/js/mods/navigation.mjs",
        "/assets/js/mods/helpers.mjs",
        "/assets/js/vendor/ghost-pwa/register.mjs",
        "/assets/js/vendor/ui/behaviors.mjs"
    ]
});