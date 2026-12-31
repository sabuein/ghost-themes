#!/usr/bin/env node
/*
  tools/kit.mjs: one command for running a theme against a Ghost site.

    npm run kit -- dev <theme>         vendor, link and start the local Ghost
    npm run kit -- deploy <theme>      zip, scan, back up the old copy, upload and activate
    npm run kit -- demo <theme> [count] [--lang ar] [--settings]
                                       generate demo content and import it

  deploy and demo use the Admin API, so they work on local and online sites:
    GHOST_ADMIN_URL=http://localhost:2368
    GHOST_ADMIN_KEY=<id>:<secret>
  `npm run kit` reads both from .env.demo at the repo root.

  Which key: deploy works with a custom integration's Admin API key. demo needs an
  owner's or administrator's staff access token, because Ghost does not let
  integrations import content. The staff token works for both.

  Both refuse to touch a site that is not on this machine unless you pass
  --remote <host>, e.g. --remote ghost.abuein.dev

  SPDX-License-Identifier: MIT
*/
import { spawnSync } from "node:child_process";
import { createHmac } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const fail = (msg) => { console.error(`✗ ${msg}`); process.exit(1); };
const ok = (msg) => console.log(`✓ ${msg}`);

const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { remote: { type: "string" }, lang: { type: "string" }, settings: { type: "boolean" } }
});
const [command, ...args] = positionals;

/* ---------- Admin API ---------- */

function site() {
    const { GHOST_ADMIN_URL: url, GHOST_ADMIN_KEY: key } = process.env;
    if (!url || !/^[0-9a-f]+:[0-9a-f]+$/i.test(key ?? "")) {
        fail("Set GHOST_ADMIN_URL and GHOST_ADMIN_KEY, for example in .env.demo at the repo root.");
    }
    const { origin, hostname, pathname } = new URL(url);
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(hostname);
    if (!local && values.remote !== hostname) {
        fail(`${hostname} is not a local site. If you really mean it, add: --remote ${hostname}`);
    }
    return { base: origin + pathname.replace(/\/(ghost\/?)?$/, ""), key };
}

function token(key) {
    const [id, secret] = key.split(":");
    const b64 = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
    const now = Math.floor(Date.now() / 1000);
    const unsigned = `${b64({ alg: "HS256", typ: "JWT", kid: id })}.${b64({ iat: now, exp: now + 300, aud: "/admin/" })}`;
    return `${unsigned}.${createHmac("sha256", Buffer.from(secret, "hex")).update(unsigned).digest("base64url")}`;
}

async function api({ base, key }, method, path, body) {
    const res = await fetch(`${base}/ghost/api/admin/${path}`, {
        method, body, redirect: "manual",
        headers: { Authorization: `Ghost ${token(key)}`, "Accept-Version": "v6.0" }
    });
    const json = await res.json().catch(() => null);
    if (!res.ok) {
        const { message = "", context = "" } = json?.errors?.[0] ?? {};
        fail(`${method} ${path}: HTTP ${res.status} ${message} ${context ?? ""}`.trim());
    }
    return json;
}

const fileForm = (field, content, name, type) => {
    const form = new FormData();
    form.append(field, new Blob([content], { type }), name);
    return form;
};

/* ---------- commands ---------- */

function themeDir(theme) {
    if (!/^[a-z0-9-]+$/i.test(theme ?? "")) fail("Name a theme, e.g. starter-kit");
    const dir = join(ROOT, "themes", theme);
    if (!existsSync(join(dir, "package.json"))) fail(`No theme called ${theme}`);
    return dir;
}

function themeTool(theme, sub, env = {}) {
    const res = spawnSync(process.execPath, [join(ROOT, "tools", "theme.mjs"), sub], {
        cwd: themeDir(theme), stdio: "inherit", env: { ...process.env, ...env }
    });
    if (res.status !== 0) process.exit(res.status ?? 1);
}

// Keeps a copy of the theme that is about to be replaced, in tools/backups/ (ignored by Git).
// Ghost lets only staff tokens download a theme, so with an integration key this just warns.
async function backupTheme(target, theme) {
    const res = await fetch(`${target.base}/ghost/api/admin/themes/${theme}/download/`, {
        redirect: "manual",
        headers: { Authorization: `Ghost ${token(target.key)}`, "Accept-Version": "v6.0" }
    });
    if (res.status === 404) return; // the site does not have this theme yet
    if (!res.ok) return console.warn(`! No backup of the current ${theme} (HTTP ${res.status}). Use a staff access token to get one.`);
    const dir = join(ROOT, "tools", "backups", "themes");
    mkdirSync(dir, { recursive: true });
    const file = join(dir, `${theme}-${new Date().toISOString().replace(/[:.]/g, "-")}.zip`);
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    ok(`Saved the current ${theme} to ${file}`);
}

const COMMANDS = {
    dev(theme) {
        themeTool(theme, "link");   // vendors first
        themeTool(theme, "start");
    },

    async deploy(theme) {
        const target = site();
        const pkg = JSON.parse(readFileSync(join(themeDir(theme), "package.json"), "utf8"));
        if (pkg.scripts?.build) {
            const res = spawnSync("npm run build", { cwd: themeDir(theme), stdio: "inherit", shell: true });
            if (res.status !== 0) process.exit(res.status ?? 1);
        }
        const tmp = mkdtempSync(join(tmpdir(), "ghost-kit-"));
        try {
            themeTool(theme, "zip", { THEME_ZIP_DIR: tmp });
            themeTool(theme, "scan-zip", { THEME_ZIP_DIR: tmp }); // stops here if gscan finds an error
            await backupTheme(target, theme);
            const zip = readFileSync(join(tmp, `${theme}.zip`));
            await api(target, "POST", "themes/upload/", fileForm("file", zip, `${theme}.zip`, "application/zip"));
            await api(target, "PUT", `themes/${theme}/activate/`);
            ok(`${theme} is active on ${target.base}`);
        } finally {
            rmSync(tmp, { recursive: true, force: true });
        }
    },

    async demo(theme, count) {
        const dir = themeDir(theme);
        if (count !== undefined && !/^\d+$/.test(count)) fail(`"${count}" is not a whole number`);
        const target = site();
        const { generateDemoContent, readBrief } = await import("./demo/index.mjs");
        const content = generateDemoContent({
            count: count === undefined ? undefined : Number(count),
            lang: values.lang, settings: values.settings, brief: readBrief(dir)
        });
        // Ghost does not check for duplicates: a second import would copy every post.
        const posts = content.db[0].data.posts.filter((post) => post.type === "post");
        const known = posts.slice(0, 20).map((post) => post.slug).join(",");
        const { posts: found } = known ? await api(target, "GET", `posts/?filter=slug:[${known}]&fields=id&limit=1`) : { posts: [] };
        if (found.length) fail(`${target.base} already has demo posts. Delete them first, or Ghost will copy them all.`);
        await api(target, "POST", "db/", fileForm("importfile", JSON.stringify(content), "demo.json", "application/json"));
        ok(`Sent ${posts.length} demo posts to ${target.base} (Ghost may take a minute to finish importing)`);
    }
};

if (!Object.hasOwn(COMMANDS, command ?? "")) fail(`Use one of: ${Object.keys(COMMANDS).join(", ")}`);
try { await COMMANDS[command](...args); }
catch (error) { fail(error.message); }
