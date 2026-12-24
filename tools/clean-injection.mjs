#!/usr/bin/env node
/*
  tools/clean-injection.mjs: find and remove injected code from the per-item
  "Code injection" fields (codeinjection_head / codeinjection_foot) of every
  post, page and tag on a Ghost site, using the Admin API. No dependencies.

  Usage (from the repo root):
    node --env-file=.env.mysite tools/clean-injection.mjs scan
    node --env-file=.env.mysite tools/clean-injection.mjs clean --contains evil.example
    node --env-file=.env.mysite tools/clean-injection.mjs clean --remove <snippet file>
    ...add --apply to a clean command to really write the changes

  The env file needs:
    GHOST_ADMIN_URL=https://example.com      (no /ghost at the end)
    GHOST_ADMIN_KEY=<id>:<secret>            (Admin API key of a custom integration)

  scan   Read-only. Backs everything up to tools/backups/, then lists each
         distinct snippet found and saves each one to its own file.
  clean  Dry run unless --apply is given.
           --contains <text>  remove whole <script> elements containing <text>
           --remove <file>    remove the exact text held in <file>
         Both can be repeated. Anything that does not match is left alone.
*/

import { createHmac } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const HERE = dirname(fileURLToPath(import.meta.url));
const FIELDS = ["codeinjection_head", "codeinjection_foot"];
const RESOURCES = ["posts", "pages", "tags"];
const SCRIPT_RE = /<script\b[^>]*>[\s\S]*?<\/script\s*>/gi;

const fail = (msg) => { console.error(`✗ ${msg}`); process.exit(1); };
const ok = (msg) => console.log(`✓ ${msg}`);

// ---------------------------------------------------------------- Admin API

const SITE = (process.env.GHOST_ADMIN_URL ?? "").replace(/\/+$/, "").replace(/\/ghost$/, "");
const KEY = process.env.GHOST_ADMIN_KEY ?? "";

function token() {
    const [id, secret] = KEY.split(":");
    const b64 = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");
    const now = Math.floor(Date.now() / 1000);
    const head = b64({ alg: "HS256", typ: "JWT", kid: id });
    const body = b64({ iat: now, exp: now + 300, aud: "/admin/" });
    const signature = createHmac("sha256", Buffer.from(secret, "hex"))
        .update(`${head}.${body}`).digest("base64url");
    return `${head}.${body}.${signature}`;
}

async function request(method, path, params = {}, payload) {
    const url = new URL(`${SITE}/ghost/api/admin/${path}`);
    for (const [name, value] of Object.entries(params)) url.searchParams.set(name, value);

    const res = await fetch(url, {
        method,
        redirect: "manual",
        headers: {
            Authorization: `Ghost ${token()}`,
            "Accept-Version": "v5.0",
            ...(payload && { "Content-Type": "application/json" })
        },
        body: payload && JSON.stringify(payload)
    });
    if (res.status >= 300 && res.status < 400) {
        throw new Error(`Redirected to ${res.headers.get("location")}: use that address in GHOST_ADMIN_URL`);
    }
    const text = await res.text();
    let json;
    try { json = JSON.parse(text); } catch { /* reported below */ }
    if (!res.ok || !json) {
        const err = json?.errors?.[0];
        throw new Error(`${method} ${path}: HTTP ${res.status} ${err?.message ?? ""} ${err?.context ?? ""}`.trim());
    }
    return json;
}

async function fetchAll(resource) {
    const items = [];
    for (let page = 1; page;) {
        const params = { limit: "100", page: String(page), order: "id asc" };
        if (resource !== "tags") {
            params.formats = "html,lexical,mobiledoc";
            params.filter = "status:[draft,scheduled,published,sent]";
        }
        const data = await request("GET", `${resource}/`, params);
        items.push(...data[resource]);
        page = data.meta?.pagination?.next ?? null;
    }
    return items;
}

async function backup() {
    const stamp = new Date().toISOString().replace(/[:.]/g, "-");
    const dir = join(HERE, "backups", `${new URL(SITE).host.replace(/:/g, "_")}-${stamp}`);
    mkdirSync(dir, { recursive: true });
    const all = {};
    for (const resource of RESOURCES) {
        all[resource] = await fetchAll(resource);
        writeFileSync(join(dir, `${resource}.json`), JSON.stringify(all[resource], null, 2));
        ok(`Backed up ${all[resource].length} ${resource}`);
    }
    console.log(`  → ${dir}\n`);
    return { dir, all };
}

const label = (resource, item) => `${resource}/${item.slug}`;

// --------------------------------------------------------------------- scan

async function scan() {
    const { dir, all } = await backup();
    const found = new Map();
    const inBody = [];

    for (const resource of RESOURCES) {
        for (const item of all[resource]) {
            for (const field of FIELDS) {
                const value = item[field];
                if (!value?.trim()) continue;
                const rest = value.replace(SCRIPT_RE, "").trim();
                for (const raw of new Set([...(value.match(SCRIPT_RE) ?? []), ...(rest ? [rest] : [])])) {
                    if (!found.has(raw)) found.set(raw, []);
                    found.get(raw).push({ field, updated: item.updated_at, where: label(resource, item) });
                }
            }
            const body = `${item.lexical ?? ""}${item.mobiledoc ?? ""}${item.html ?? ""}`;
            if (/<script\b/i.test(body)) inBody.push(label(resource, item));
        }
    }

    const snippets = [...found].sort((a, b) => b[1].length - a[1].length);
    console.log(`${snippets.length} distinct snippet(s) in code injection fields\n`);
    snippets.forEach(([snippet, uses], index) => {
        const file = join(dir, `snippet-${String(index + 1).padStart(3, "0")}.txt`);
        writeFileSync(file, snippet);
        const dates = uses.map((use) => use.updated).filter(Boolean).sort();
        const shown = snippet.replace(/\s+/g, " ");
        console.log(`#${index + 1}  ${uses.length} use(s), in ${[...new Set(uses.map((use) => use.field))].join(" + ")}`);
        console.log(`    last edited: ${dates[0]} … ${dates.at(-1)}`);
        console.log(`    e.g. ${uses.slice(0, 3).map((use) => use.where).join(", ")}`);
        console.log(`    ${shown.length > 200 ? `${shown.slice(0, 200)}…` : shown}`);
        console.log(`    file: ${file}\n`);
    });

    if (inBody.length) {
        console.log(`<script> inside the content itself (${inBody.length}), review by hand, never changed by this tool:`);
        inBody.forEach((where) => console.log(`    ${where}`));
    }
}

// -------------------------------------------------------------------- clean

function makeStripper({ contains = [], remove = [] }) {
    const needles = contains.map((text) => text.trim().toLowerCase());
    const exact = remove.map((file) => readFileSync(resolve(file), "utf8").replace(/\r?\n$/, ""));
    if (!needles.length && !exact.length) fail("clean needs --contains <text> or --remove <file>");
    if (needles.some((text) => text.length < 4)) fail("--contains needs at least 4 characters");
    if (exact.some((text) => !text.trim())) fail("A --remove file is empty");

    return (value) => {
        if (!value) return value;
        let out = value;
        for (const text of exact) out = out.split(text).join("");
        if (needles.length) {
            out = out.replace(SCRIPT_RE, (element) =>
                needles.some((text) => element.toLowerCase().includes(text)) ? "" : element);
        }
        if (out === value) return value;
        return out.trim() ? out : null;
    };
}

function changesFor(item, strip) {
    const changes = {};
    for (const field of FIELDS) {
        const next = strip(item[field]);
        if (next !== item[field]) changes[field] = next;
    }
    return changes;
}

async function clean(options) {
    const strip = makeStripper(options);
    const { all } = await backup();
    const targets = RESOURCES.flatMap((resource) => all[resource]
        .filter((item) => Object.keys(changesFor(item, strip)).length)
        .map((item) => ({ resource, item })));

    for (const { resource, item } of targets) {
        for (const [field, next] of Object.entries(changesFor(item, strip))) {
            const kept = next === null ? "field becomes empty" : `keeps ${next.length} of ${item[field].length} characters`;
            console.log(`  ${label(resource, item)}  ${field}: ${kept}`);
        }
    }
    console.log(`\n${targets.length} item(s) match`);
    if (!options.apply) return console.log("Dry run, nothing changed. Add --apply to write these changes.");

    let failed = 0;
    for (const { resource, item } of targets) {
        try {
            // Re-read just before writing: updated_at is Ghost's collision check.
            const fresh = (await request("GET", `${resource}/${item.id}/`))[resource][0];
            const changes = changesFor(fresh, strip);
            if (!Object.keys(changes).length) continue;
            await request("PUT", `${resource}/${item.id}/`, {}, {
                [resource]: [{ ...changes, updated_at: fresh.updated_at }]
            });
            const after = (await request("GET", `${resource}/${item.id}/`))[resource][0];
            if (Object.keys(changesFor(after, strip)).length) throw new Error("still present after saving");
            ok(label(resource, item));
        } catch (err) {
            failed += 1;
            console.error(`✗ ${label(resource, item)}: ${err.message}`);
        }
    }
    console.log(`\n${targets.length - failed} cleaned, ${failed} failed`);
    if (failed) process.exitCode = 1;
}

// --------------------------------------------------------------------- main

try {
    const { positionals: [command], values } = parseArgs({
        allowPositionals: true,
        options: {
            contains: { type: "string", multiple: true },
            remove: { type: "string", multiple: true },
            apply: { type: "boolean", default: false }
        }
    });
    if (!["scan", "clean"].includes(command)) fail("Usage: clean-injection.mjs scan | clean [--contains <text>] [--remove <file>] [--apply]");
    if (!/^https?:\/\//.test(SITE)) fail("Set GHOST_ADMIN_URL, e.g. https://example.com");
    if (!/^[0-9a-f]+:[0-9a-f]{64}$/i.test(KEY)) fail("Set GHOST_ADMIN_KEY to an Admin API key (<id>:<secret>), not a Content API key");
    await (command === "scan" ? scan() : clean(values));
} catch (err) {
    fail(err.message);
}