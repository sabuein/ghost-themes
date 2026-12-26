"use strict";

import "./vendor/ui/behaviors.mjs";

import { buildNav } from "nav";
import { registerServiceWorker } from "ghost-pwa";

/**
 * Palestine Riders: App Shell
 * Vanilla ES6+, no frameworks, PWA-ready
 */

// ─── DOM refs ────────────────────────────────────────────────────────────────
const navList = document.getElementById("nav-list");
const pwaStatus = document.getElementById("pwa-status");

// ─── Init ────────────────────────────────────────────────────────────────────
if (navList) buildNav(navList);

registerServiceWorker().then((registration) => {
  // null = not supported, not HTTPS, or registration failed
  if (registration && pwaStatus) pwaStatus.textContent = "⚡ PWA Ready";
});