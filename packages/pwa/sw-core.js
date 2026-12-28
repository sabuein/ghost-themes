/*
  @sabuein/ghost-pwa: sw-core.js
  A classic script (no import/export) so it can be loaded with importScripts().
  Firefox does not run module service workers yet, so classic is the safe choice.

  Usage, in the theme's root service-worker.mjs (a classic worker, whatever the extension):

      const VERSION = "v4";
      importScripts(`/assets/js/vendor/ghost-pwa/sw-core.js?v=${VERSION}`);
      self.GhostPWA.start({ prefix: "starter-kit", version: VERSION });

  start() must run while the worker script is first evaluated (top level, not
  inside a promise or event), because that is when event listeners must be added.

  Strategies
    • Pages (navigations) ...... network-first → cached copy → offline page → inline fallback
    • Start page ............... saved at install, so the app opens offline after one visit
    • /assets/ with ?v=hash .... cache-first; offline, falls back to any cached copy of that file
    • /assets/ without ?v ...... stale-while-revalidate
    • Same-origin images ....... stale-while-revalidate, capped
    • Never touched ............ non-GET, range (video) requests, other origins, Ghost Admin,
                                 Members API, previews, link redirects, RSS and sitemaps
*/
"use strict";

(() => {
    const CORE_VERSION = "0.3.0";

    // Paths Ghost owns that must always go straight to the network.
    const GHOST_BYPASS = /^\/(?:ghost|members|\.ghost|p|r|email|unsubscribe|webmentions)(?:\/|$)|\/(?:rss\/?|sitemap[^/]*\.xml)$/;

    const DEFAULT_LIMITS = { static: 80, pages: 30, images: 60 };

    const OFFLINE_HTML =
        "<!doctype html><html lang=en><meta charset=utf-8>" +
        "<meta name=viewport content='width=device-width,initial-scale=1'>" +
        "<title>Offline</title><p>You are offline. Please check your connection and try again.</p>";

    let started = false;

    const start = (options = {}) => {
        if (started) throw new Error("[GhostPWA] start() was called twice.");
        started = true;

        const {
            prefix,
            version,
            takeOver = false,
            offlineUrl = "/offline/",
            startUrl = "/",          // saved at install; null turns this off
            precache = [],
            limits = {},
            bypass = [],             // extra RegExps tested against url.pathname
            legacyPrefixes = [],     // cache-name prefixes from older workers to clean up
            notificationIcon = "/assets/images/android/android-launchericon-192-192.png",
            debug = false
        } = options;

        if (!/^[a-z0-9-]+$/i.test(prefix ?? "")) throw new TypeError("[GhostPWA] prefix must be letters, digits or dashes.");
        if (!version) throw new TypeError("[GhostPWA] version is required.");

        const log = (...args) => debug && console.log("[GhostPWA]", ...args);

        const CACHES = {
            core: `${prefix}-core-${version}`,      // precached shell: never trimmed
            static: `${prefix}-static-${version}`,
            pages: `${prefix}-pages-${version}`,
            images: `${prefix}-images-${version}`
        };

        const max = { ...DEFAULT_LIMITS, ...limits };
        const LIMITS = {
            [CACHES.static]: max.static,
            [CACHES.pages]: max.pages,
            [CACHES.images]: max.images
        };

        const PRECACHE = [...new Set([offlineUrl, ...precache])];
        const BYPASS = [GHOST_BYPASS, ...bypass];
        const OWNED = [`${prefix}-`, ...legacyPrefixes];

        /* ---------- helpers ---------- */

        const trimCache = async (cacheName) => {
            const limit = LIMITS[cacheName];
            if (!limit) return;
            const cache = await caches.open(cacheName);
            // The start page is never trimmed, so the app can always open offline.
            const startHref = startUrl && new URL(startUrl, self.location.origin).href;
            const keys = (await cache.keys()).filter(({ url }) => url !== startHref);
            const excess = keys.length - limit;
            if (excess > 0) await Promise.all(keys.slice(0, excess).map((key) => cache.delete(key)));
        };

        // Only store complete, public, same-origin responses.
        // Ghost sends "private"/"no-store" for signed-in member pages, so those are skipped.
        const putSafe = async (cacheName, request, response) => {
            if (!response?.ok || response.type !== "basic") return;
            if (/no-store|private/i.test(response.headers.get("Cache-Control") ?? "")) return;
            const cache = await caches.open(cacheName);
            await cache.put(request, response);
            await trimCache(cacheName);
        };

        // Kept with the other pages, not in the core cache, so later visits replace this copy.
        // A redirect (e.g. to /private/) is skipped: browsers refuse a stored redirect for a page load.
        const saveStartPage = async () => {
            if (!startUrl) return;
            try {
                const request = new Request(startUrl, { cache: "reload" });
                const response = await fetch(request);
                if (!response.redirected) await putSafe(CACHES.pages, request, response);
            } catch {
                console.warn("[GhostPWA] Could not save the start page", startUrl);
            }
        };

        const offlineResponse = () => new Response(OFFLINE_HTML, {
            status: 503,
            headers: { "Content-Type": "text/html; charset=utf-8" }
        });

        /* ---------- strategies ---------- */

        const networkFirst = async (event) => {
            const { request } = event;
            try {
                const response = (await event.preloadResponse) ?? (await fetch(request));
                event.waitUntil(putSafe(CACHES.pages, request, response.clone()));
                return response;
            } catch {
                log("offline, serving cached page", request.url);
                return (await caches.match(request))
                    ?? (await caches.match(request, { ignoreSearch: true }))
                    ?? (await caches.match(offlineUrl))
                    ?? offlineResponse();
            }
        };

        const cacheFirst = async (event, cacheName) => {
            const { request } = event;
            const cached = await caches.match(request);
            if (cached) return cached;
            try {
                const response = await fetch(request);
                event.waitUntil(putSafe(cacheName, request, response.clone()));
                return response;
            } catch (error) {
                // Offline and this exact ?v= is not cached: any cached copy of the file
                // (an older hash, or the precached unversioned URL) beats a broken page.
                const fallback = await caches.match(request, { ignoreSearch: true });
                if (fallback) return fallback;
                throw error;
            }
        };

        const staleWhileRevalidate = async (event, cacheName) => {
            const { request } = event;
            const network = fetch(request).then(async (response) => {
                await putSafe(cacheName, request, response.clone());
                return response;
            });
            event.waitUntil(network.catch(() => { })); // keep the worker alive for the background update
            return (await caches.match(request)) ?? network;
        };

        /* ---------- lifecycle ---------- */

        self.addEventListener("install", (event) => {
            event.waitUntil((async () => {
                const cache = await caches.open(CACHES.core);
                // allSettled: one missing file must not abort the whole install
                const results = await Promise.allSettled(
                    PRECACHE.map((url) => cache.add(new Request(url, { cache: "reload" })))
                );
                results.forEach((result, i) => {
                    if (result.status === "rejected") console.warn("[GhostPWA] Could not precache", PRECACHE[i]);
                });
                await saveStartPage();
                if (takeOver) await self.skipWaiting();
            })());
        });

        self.addEventListener("activate", (event) => {
            event.waitUntil((async () => {
                const keep = new Set(Object.values(CACHES));
                const keys = await caches.keys();
                // Only remove caches this theme owns; leave anything else on the origin alone.
                await Promise.all(keys
                    .filter((key) => !keep.has(key) && OWNED.some((p) => key.startsWith(p)))
                    .map((key) => caches.delete(key)));
                if (self.registration.navigationPreload) await self.registration.navigationPreload.enable();
                await self.clients.claim();
                log("activated", version);
            })());
        });

        /* ---------- routing ---------- */

        self.addEventListener("fetch", (event) => {
            const { request } = event;
            if (request.method !== "GET" || request.headers.has("range")) return;

            const url = new URL(request.url);
            if (url.origin !== self.location.origin) return;
            if (BYPASS.some((re) => re.test(url.pathname))) return;

            if (request.mode === "navigate") {
                event.respondWith(networkFirst(event));
                return;
            }

            if (/^\/(?:assets|public)\//.test(url.pathname)) {
                event.respondWith(url.searchParams.has("v")
                    ? cacheFirst(event, CACHES.static)
                    : staleWhileRevalidate(event, CACHES.static));
                return;
            }

            if (request.destination === "image") {
                event.respondWith(staleWhileRevalidate(event, CACHES.images));
            }
        });

        /* ---------- messages ---------- */

        self.addEventListener("message", (event) => {
            switch (event.data?.type) {
                case "SKIP_WAITING":
                    self.skipWaiting();
                    break;
                case "GET_VERSION":
                    event.ports[0]?.postMessage({ version, core: CORE_VERSION });
                    break;
                case "CLEAN_UP": // kept so older theme scripts that still send it do no harm
                    event.waitUntil(Promise.all(Object.keys(LIMITS).map(trimCache)));
                    break;
            }
        });

        /* ---------- push (ready for later; Ghost does not send pushes itself) ---------- */

        // Only open pages on this site, whatever URL a push payload carries.
        const sameOriginUrl = (value) => {
            try {
                const url = new URL(value ?? "/", self.location.origin);
                return url.origin === self.location.origin ? url.href : self.location.origin + "/";
            } catch {
                return self.location.origin + "/";
            }
        };

        self.addEventListener("push", (event) => {
            let data = {};
            try { data = event.data?.json() ?? {}; }
            catch { data = { message: event.data?.text() }; }

            event.waitUntil(self.registration.showNotification(data.title ?? "New update", {
                body: data.message ?? "",
                icon: data.icon ?? notificationIcon,
                data: { url: sameOriginUrl(data.url) }
            }));
        });

        self.addEventListener("notificationclick", (event) => {
            event.notification.close();
            const target = sameOriginUrl(event.notification.data?.url);
            event.waitUntil((async () => {
                const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
                const open = windows.find((client) => client.url === target);
                return open ? open.focus() : self.clients.openWindow(target);
            })());
        });

        log("started", { prefix, version, core: CORE_VERSION });
    };

    self.GhostPWA = Object.freeze({ start, version: CORE_VERSION });
})();