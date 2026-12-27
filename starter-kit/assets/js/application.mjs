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
    qs('meta[name="theme-color"]')?.setAttribute("content", dark ? "#111111" : "#f9f9f9");
};
modeButton?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    store.set("theme", root.dataset.theme);
    showMode();
});
showMode();

/* ---------- Cookie notice ---------- */
const cookies = qs("#cookies");
if (cookies) cookies.hidden = store.get("cookiesSeen") === "true";
qs('[data-action="cookies"]')?.addEventListener("click", () => {
    store.set("cookiesSeen", "true");
    cookies.hidden = true;
});

/* ---------- Install button: shown only while the browser offers to install ---------- */
const installButton = qs('[data-action="install"]');
let installEvent = null;
window.addEventListener("beforeinstallprompt", (event) => {
    if (!installButton) return;
    event.preventDefault();
    installEvent = event;
    installButton.hidden = false;
});
installButton?.addEventListener("click", async () => {
    await installEvent?.prompt();
    installEvent = null; // a prompt can be used once
    installButton.hidden = true;
});
window.addEventListener("appinstalled", () => { if (installButton) installButton.hidden = true; });

/* ---------- Online / offline ---------- */
watchConnection((online) => {
    const bar = qs("#offline-bar");
    if (bar) bar.hidden = online;
});

/* ---------- Service worker ---------- */
registerServiceWorker({
    // Asks before reloading, so nobody loses their place while reading.
    onUpdate: (activate) => {
        const bar = document.createElement("div");
        bar.className = "bar";
        bar.setAttribute("role", "status");
        bar.innerHTML = 'A new version is available. <button type="button">Refresh</button>';
        bar.querySelector("button").addEventListener("click", activate, { once: true });
        document.body.append(bar);
    }
});