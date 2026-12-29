import "ui";
import { registerServiceWorker, watchConnection } from "ghost-pwa";

// Module scripts run after the HTML is parsed, so the DOM is ready here.
// Every lookup is optional: a template without one of these parts must not stop the rest.
const qs = (selector) => document.querySelector(selector);

// localStorage throws when the visitor blocks site data.
const store = {
    get(key) { try { return localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { localStorage.setItem(key, value); } catch { } }
};

/* ---------- Menu ---------- */
const menuButton = qs('[data-action="menu"]');
menuButton?.addEventListener("click", () => {
    const open = qs("#site-menu")?.classList.toggle("menu-visible") ?? false;
    menuButton.setAttribute("aria-expanded", String(open));
});

/* ---------- Dark mode (first value is set in default.hbs, before paint) ---------- */
const root = document.documentElement;
const modeButton = qs('[data-action="mode"]');
const showMode = () => {
    const dark = root.dataset.theme === "dark";
    modeButton?.setAttribute("aria-pressed", String(dark));
    const meta = qs('meta[name="theme-color"]');
    if (meta) meta.content = meta.dataset[root.dataset.theme];
};
modeButton?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    store.set("theme", root.dataset.theme);
    showMode();
});
showMode();

/* ---------- Cookie notice ---------- */
const cookies = qs("#cookies");
const cookiesSeen = store.get("cookiesSeen") === "true";
if (cookies) cookies.hidden = cookiesSeen;
qs('[data-action="cookies"]')?.addEventListener("click", () => {
    store.set("cookiesSeen", "true");
    cookies.hidden = true;
});

/* ---------- Install: only for browsers without the <install> element ---------- */
if (!("HTMLInstallElement" in window)) {
    let installEvent = null;
    window.addEventListener("beforeinstallprompt", (event) => {
        event.preventDefault();
        installEvent = event;
        root.classList.add("can-install");
    });
    qs('[data-action="install"]')?.addEventListener("click", async () => {
        await installEvent?.prompt();
        installEvent = null; // a prompt can be used once
        root.classList.remove("can-install");
    });
    window.addEventListener("appinstalled", () => root.classList.remove("can-install"));
}

/* ---------- Install tip for iPhone and iPad ---------- */
// navigator.standalone exists only in Apple's browsers: false means "not opened from the Home Screen".
// It waits until the cookie notice is gone, so there is one message at a time.
const installTip = qs("#install-tip");
if (installTip && navigator.standalone === false && navigator.maxTouchPoints > 1) {
    installTip.hidden = store.get("installTipSeen") === "true" || Boolean(cookies && !cookiesSeen);
}
qs('[data-action="install-tip"]')?.addEventListener("click", () => {
    store.set("installTipSeen", "true");
    installTip.hidden = true;
});

/* ---------- Online / offline ---------- */
watchConnection((online) => {
    const bar = qs("#offline-bar");
    if (bar) bar.hidden = online;
});

/* ---------- Service worker ---------- */
registerServiceWorker({
    // Asks before reloading, so nobody loses their place while reading.
    onUpdate: (activate) => {
        const bar = qs("#update-bar");
        if (!bar) return;
        qs('[data-action="update"]')?.addEventListener("click", activate, { once: true });
        if (installTip) installTip.hidden = true;
        bar.hidden = false;
    }
});