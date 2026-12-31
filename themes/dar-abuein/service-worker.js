/*
  service-worker.js: dar-abuein
  Classic worker (registered WITHOUT { type: "module" }); the shared logic lives in
  @sabuein/ghost-pwa, copied into assets/js/vendor/ghost-pwa by `npm run vendor`/`zip`.
  Bump VERSION whenever this file, a precached file or packages/pwa changes.
*/
"use strict";

const VERSION = "v5";

importScripts(`/assets/js/vendor/ghost-pwa/sw-core.js?v=${VERSION}`);

self.GhostPWA.start({
    prefix: "dar-abuein",
    version: VERSION,
    offlineUrl: "/offline/",
    legacyPrefixes: ["abuein-v"],
    notificationIcon: "/assets/images/AppImages/android/android-launchericon-192-192.png",
    bypass: [/^\/(?:api|admin)(?:\/|$)/],
    // Unversioned copies: used as offline fallbacks for any ?v= hash.
    precache: [
        "/app.webmanifest",
        "/assets/css/screen.css",
        "/assets/css/vars.css",
        "/assets/css/components/global.css",
        "/assets/css/components/forms.css",
        "/assets/css/components/buttons.css",
        "/assets/css/ghost/header.css",
        "/assets/css/ghost/content.css",
        "/assets/css/ghost/readmore.css",
        "/assets/css/ghost/members.css",
        "/assets/css/ghost/errors.css",
        "/assets/css/ghost/footer.css",
        "/assets/css/ghost/badge.css",
        "/assets/css/ghost/pagination.css",
        "/assets/css/ghost/comments.css",
        "/assets/js/app.js",
        "/assets/js/extra/infiniteScroll.js",
        "/assets/js/extra/menuOpen.js",
        "/assets/js/vendor/ghost-pwa/register.mjs"
    ]
});