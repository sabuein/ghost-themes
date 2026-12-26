"use strict";

import "./vendor/ui/behaviors.mjs";

import { id, qs, clearSiteData, addAppInstallButton } from "helpers";
import {
    closeCookiesButton,
    toggleBackToTopButton,
    scrollBackToTop,
    setupDialogs
} from "view";
import { registerServiceWorker } from "ghost-pwa";

// Module scripts run after the HTML is parsed, so the DOM is ready here.
// Every lookup is optional: a template without one of these parts must not stop the rest.

/* ---------- COOKIES ---------- */
const cookies = id("cookies");
if (cookies) {
    if (window.localStorage.getItem("isCookiesVisible") === "false") cookies.remove();
    else {
        const closeCookies = id("close-cookies");
        closeCookies?.addEventListener("click", closeCookiesButton);
        id("accept-cookies")?.addEventListener("click", () => {
            window.localStorage.setItem("isCookiesVisible", "false");
            closeCookies?.click();
        });
    }
}

/* ---------- MENU ---------- */
const menuButton = qs(`button[data-action="menu"]`);
const menu = qs(`ul.primary-nav`);
if (menuButton && menu) {
    menuButton.addEventListener("click", () => menu.classList.toggle("menu-visible"));
    menu.querySelector(`li:first-child button`)?.addEventListener("click", () => menuButton.click());
}

/* ---------- CLEAR SITE DATA ---------- */
id("clearSiteDataButton")?.addEventListener("click", clearSiteData);

/* ---------- BACK TO TOP ---------- */
const backToTop = qs(`a[href="#app"]`);
if (backToTop) {
    backToTop.addEventListener("click", scrollBackToTop);
    window.addEventListener("scroll", () => toggleBackToTopButton(backToTop), { passive: true });
}

/* ---------- THEME TOGGLE ---------- */
const root = document.documentElement;
if (!root.dataset.theme) root.dataset.theme = "light";

const [toLight, toDark] = document.querySelectorAll('[data-action="mode"]');
const showToggle = (button, visible) => {
    if (!button) return;
    button.hidden = !visible;
    button.disabled = !visible;
};
[toLight, toDark].forEach((button) => button?.addEventListener("click", () => {
    const theme = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = theme;
    showToggle(toLight, theme === "light");
    showToggle(toDark, theme === "dark");
}));

/* ---------- DIALOGS ---------- */
setupDialogs();

/* ---------- SERVICE WORKER ---------- */
registerServiceWorker({
    // Shows a small "new version" prompt instead of reloading while someone is reading.
    onUpdate: (activate) => {
        const bar = document.createElement("div");
        bar.className = "update-bar";
        bar.setAttribute("role", "status");
        bar.innerHTML = `A new version is available. <button type="button">Refresh</button>`;
        bar.querySelector("button").addEventListener("click", activate, { once: true });
        document.body.append(bar);
    }
}).then((registration) => {
    // Offer the install button once the service worker is in place.
    if (registration) addAppInstallButton();
});