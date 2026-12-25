/*
  @sabuein/ghost-pwa: register.mjs
  Page-side helpers (an ES module). Map it in the theme's import map:

      "ghost-pwa": "{{asset 'js/vendor/ghost-pwa/register.mjs'}}"

  then:

      import { registerServiceWorker } from "ghost-pwa";
      registerServiceWorker({ onUpdate: (activate) => activate() });
*/

const afterLoad = () => document.readyState === "complete"
    ? Promise.resolve()
    : new Promise((resolve) => window.addEventListener("load", resolve, { once: true }));

/**
 * Registers the theme's root service worker after the page has loaded.
 * @param {object}   [options]
 * @param {string}   [options.url="/service-worker.mjs"]
 * @param {string}   [options.scope="/"]
 * @param {(activate: () => void, worker: ServiceWorker) => void} [options.onUpdate]
 *        Called when a new version is waiting. Call activate() (e.g. from a
 *        "Refresh" button) to switch to it; the page then reloads once.
 * @returns {Promise<ServiceWorkerRegistration|null>}
 */
export const registerServiceWorker = async ({ url = "/service-worker.mjs", scope = "/", onUpdate } = {}) => {
    if (!("serviceWorker" in navigator) || !window.isSecureContext) return null;

    await afterLoad(); // don't compete with the page's own requests

    const hadController = Boolean(navigator.serviceWorker.controller);
    let registration;
    try {
        // updateViaCache "none": Ghost serves /assets/ with a one-year max-age, so without
        // this the browser could keep using an old imported sw-core.js from its HTTP cache.
        registration = await navigator.serviceWorker.register(url, { scope, updateViaCache: "none" });
    } catch (error) {
        console.warn("[GhostPWA] Service worker registration failed:", error);
        return null;
    }

    const announce = (worker) => {
        // No controller means this is the first install, not an update.
        if (!worker || !navigator.serviceWorker.controller) return;
        onUpdate?.(() => worker.postMessage({ type: "SKIP_WAITING" }), worker);
    };

    announce(registration.waiting);
    registration.addEventListener("updatefound", () => {
        const worker = registration.installing;
        worker?.addEventListener("statechange", () => {
            if (worker.state === "installed") announce(worker);
        });
    });

    // Reload once when a new worker takes over, but not on the very first install.
    let reloading = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (!hadController || reloading) return;
        reloading = true;
        window.location.reload();
    });

    return registration;
};

/** Asks the active worker for its version, e.g. { version: "v4", core: "0.1.0" }. */
export const getServiceWorkerVersion = async () => {
    const worker = navigator.serviceWorker?.controller;
    if (!worker) return null;
    const { port1, port2 } = new MessageChannel();
    const reply = new Promise((resolve) => {
        port1.onmessage = ({ data }) => resolve(data);
        setTimeout(() => resolve(null), 2000);
    });
    worker.postMessage({ type: "GET_VERSION" }, [port2]);
    return reply;
};

/**
 * Calls back with true/false when the connection changes, and once straight away.
 * Returns a function that stops listening.
 */
export const watchConnection = (callback) => {
    const update = () => callback(navigator.onLine);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    update();
    return () => {
        window.removeEventListener("online", update);
        window.removeEventListener("offline", update);
    };
};