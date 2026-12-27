/*
  service-worker.js: abuein-dev
  Classic worker (registered WITHOUT { type: "module" }); the shared logic lives in
  @sabuein/ghost-pwa, copied into assets/js/vendor/ghost-pwa by `npm run vendor`/`zip`.
  Bump VERSION whenever this file, a precached file or packages/pwa changes.
*/
"use strict";

const VERSION = "v3";

importScripts(`/assets/js/vendor/ghost-pwa/sw-core.js?v=${VERSION}`);

self.GhostPWA.start({
    prefix: "abuein-dev",
    version: VERSION,
    offlineUrl: "/offline/",
    legacyPrefixes: ["abuein-static-", "abuein-runtime-"],
    notificationIcon: "/assets/images/AppImages/android/android-launchericon-192-192.png",
    // Unversioned copies: used as offline fallbacks for any ?v= hash.
    precache: [
        "/app.webmanifest",
        "/assets/css/screen.css",
        "/assets/css/components/variables.css",
        "/assets/css/components/reset.css",
        "/assets/css/components/global.css",
        "/assets/css/components/notification.css",
        "/assets/css/components/progressive.css",
        "/assets/css/components/buttons.css",
        "/assets/css/components/ghost.css",
        "/assets/css/components/content.css",
        "/assets/css/components/animation.css",
        "/assets/css/components/test.css",
        "/assets/css/components/responsive.css",
        "/assets/css/widgets/careers.css",
        "/assets/css/widgets/feedback.css",
        "/assets/css/widgets/portfolio.css",
        "/assets/css/widgets/default.css",
        "/assets/js/application.mjs",
        "/assets/js/mods/beaconClient.mjs",
        "/assets/js/mods/notifier.mjs",
        "/assets/js/mods/pwa.mjs",
        "/assets/js/mods/router.mjs",
        "/assets/js/mods/theme.mjs",
        "/assets/js/mods/ui.mjs",
        "/assets/js/vendor/ghost-pwa/register.mjs",
        "/assets/js/vendor/ui/behaviors.mjs"
    ]
});