#!/usr/bin/env node
/*
  tools/demo/index.mjs: builds demo content that Ghost can import.

  From a theme folder, or with -w <theme>:
    npm run demo                       the default set
    npm run demo -- 20                 any number of posts, spread across all topics
    npm run demo -- 20 --lang ar       in Arabic
    npm run demo -- 100 --settings     also sets the site title, menus and colour

  Import the file in Ghost Admin: Settings → Import/Export. Use a new or test site:
  Ghost does not check for duplicates.

  Which content:
    - starter-kit has its own posts: 100 in English (posts-en.mjs), 30 in Arabic
      (posts-ar.mjs). English sets of 20 or more also get three Arabic posts.
    - A theme with a demo.json gets sample posts about that client's topics:
        { "site": "Olive & Thyme", "language": "en", "topics": ["Recipes", "Events"],
          "authors": ["Mona Saleh"], "posts": 100 }
      Optional: "description", "accent", and "articles" (real posts, which come
      first): [{ "title", "excerpt", "topic", "lead", "points", "takeaway", "blocks" }].
      In Arabic, a topic can be { "name": "وصفات", "slug": "recipes" }.
    - Asking for more posts than there are repeats them with a number in the title.

  Copyright (c) 2026 Salaheddin AbuEin <salaheddin@abuein.dev>
  https://abuein.dev/
  SPDX-License-Identifier: MIT
*/

import { createHash } from "node:crypto";
import { existsSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

import { blocksToHtml, escapeHtml, imageUrl } from "./cards.mjs";
import { clientContent } from "./client.mjs";
import { posts as postsAr } from "./posts-ar.mjs";
import { posts as postsEn } from "./posts-en.mjs";
import * as siteAr from "./site-ar.mjs";
import * as siteEn from "./site-en.mjs";

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const EXPORT_VERSION = "6.67.0";
const ACCENT = "#1f5fbf";
const DAY = 24 * 60 * 60 * 1000;
const LANGS = { en: { site: siteEn, posts: postsEn }, ar: { site: siteAr, posts: postsAr } };

/* ---------- Small helpers ---------- */

const digest = (value) => createHash("sha1").update(String(value)).digest("hex");
const oid = (namespace) => digest(`starter-kit-demo:${namespace}`).slice(0, 24);
const iso = (ms) => new Date(ms).toISOString();

const uuid = (namespace) => {
    const hex = digest(`starter-kit-demo:uuid:${namespace}`).split("");
    hex[12] = "4";
    hex[16] = "8";
    return [
        hex.slice(0, 8).join(""),
        hex.slice(8, 12).join(""),
        hex.slice(12, 16).join(""),
        hex.slice(16, 20).join(""),
        hex.slice(20, 32).join("")
    ].join("-");
};

// The same addresses that Ghost makes from English titles.
function slugify(value) {
    return String(value || "")
        .replace(/£/g, "-")
        .replace(/(\s|\.|@|:|\/|\?|#|\[|\]|!|\$|&|\(|\)|\*|\+|,|;|=|\\|%|<|>|\||\^|~|"|\{|\}|`|–|—)/g, "-")
        .replace(/'/g, "")
        .toLowerCase()
        .replace(/-+/g, "-")
        .replace(/[^a-z0-9-]/g, "") // other alphabets need their own slug
        .replace(/-+/g, "-")
        .replace(/^-+|-+$/g, "");
}

/* ---------- Choosing the posts ---------- */

// One post from each topic in turn, so neighbours are never about the same thing.
function roundRobin(groups) {
    const order = [];
    const longest = Math.max(0, ...groups.map((group) => group.posts.length));
    for (let i = 0; i < longest; i++) {
        for (const group of groups) if (group.posts[i]) order.push({ group, post: group.posts[i] });
    }
    return order;
}

function choose(groups, count) {
    const all = roundRobin(groups);
    // Small sets keep the posts that test the design: every card, a long title,
    // no image, members-only and paid.
    const wanted = new Set([
        ...all.filter(({ post }) => post.essential),
        ...all.filter(({ post }) => !post.essential)
    ].slice(0, count));
    const chosen = all.filter((entry) => wanted.has(entry));

    for (let copy = 2; all.length && chosen.length < count; copy++) {
        for (const { group, post } of all.slice(0, count - chosen.length)) {
            chosen.push({ group, copy, post: {
                ...post, featured: false,
                title: `${post.title} (${copy})`,
                slug: `${post.slug || slugify(post.title)}-${copy}`
            } });
        }
    }
    return chosen;
}

function postHtml(post, group, words) {
    return [
        `<p>${post.lead}</p>`,
        post.points?.length ? `<h2>${escapeHtml(group.pointsTitle || words.keyPoints)}</h2>` : "",
        post.points?.length ? `<ul>${post.points.map((point) => `<li>${point}</li>`).join("")}</ul>` : "",
        blocksToHtml(post.blocks),
        post.takeaway ? `<p><strong>${words.takeaway}</strong> ${post.takeaway}</p>` : ""
    ].filter(Boolean).join("\n");
}

/* ---------- The import file ---------- */

/**
 * @param {object|number} [options] a number is short for { count }
 * @param {number}  [options.count]          number of posts; the default depends on the set
 * @param {string}  [options.lang]           "en" or "ar"
 * @param {boolean} [options.settings=false] include the site title, menus, colour and language
 * @param {object}  [options.brief]          a client's demo.json; none means starter-kit
 * @returns {{ db: [{ meta: object, data: object }] }}
 */
export function generateDemoContent(options = {}) {
    if (typeof options === "number") options = { count: options };
    const { settings: withSettings = false, brief } = options;
    const lang = options.lang ?? brief?.language ?? "en";
    if (!LANGS[lang]) throw new Error(`Unknown language "${lang}". Use one of: ${Object.keys(LANGS).join(", ")}`);
    if (brief && !brief.site) throw new Error('demo.json needs a "site" name');

    const own = !brief;
    const { site: base, posts: builtIn } = LANGS[lang];
    const { words } = base;
    const content = own
        ? { posts: builtIn, tags: base.tags, authors: base.authors, description: base.starterKit.description }
        : clientContent(brief, lang, slugify);
    const site = own ? base.starterKit.site : brief.site;

    if (brief) {
        // The post with every editor card is useful on any site.
        const { essential, ...card } = builtIn[0].posts[0];
        content.posts[0].posts.unshift({ ...card, essential: true, slug: "every-editor-card" });
    }

    const size = content.posts.reduce((total, group) => total + group.posts.length, 0);
    const count = options.count ?? brief?.posts ?? (own ? size : 100);
    if (!Number.isInteger(count) || count < 0 || count > 5000) {
        throw new RangeError(`The number of posts must be a whole number from 0 to 5000; received ${count}`);
    }

    const chosen = choose(content.posts, count);
    if (own && lang === "en" && count >= 20) {
        const samples = postsAr.flatMap((group) => group.posts
            .filter((post) => post.sample)
            .map((post) => ({ group, post: { ...post, featured: false }, internal: "#ar" })));
        samples.forEach((sample, i) => chosen.splice(4 + i * 6, 0, sample));
    }

    const now = Date.now();
    const createdAt = iso(now);
    const emailHost = own ? "starter-kit.example" : `${slugify(site) || "client"}.example`;

    /* Tags. Internal ones start with # and are hidden from readers. */
    const tagRows = new Map();
    const tag = (slug, name, description = null) => {
        const internal = name.startsWith("#");
        if (!tagRows.has(slug)) {
            tagRows.set(slug, {
                id: oid(`tag:${slug}`), name, slug, description,
                visibility: internal ? "internal" : "public",
                created_at: createdAt, updated_at: createdAt
            });
        }
        return tagRows.get(slug);
    };
    // In the order of the topics, whichever post comes first.
    for (const group of content.posts) {
        if (chosen.some((entry) => entry.group.tag === group.tag)) tag(group.tag, ...content.tags[group.tag]);
    }

    /* Authors. Posts by "owner" have no author row: Ghost gives them to the site's owner. */
    const authorRole = { id: oid("role:Author"), name: "Author", description: "Authors", created_at: createdAt, updated_at: createdAt };
    const users = Object.entries(content.authors).map(([key, author]) => ({
        id: oid(`user:${key}`),
        name: author.name,
        slug: author.slug,
        password: `not-a-real-password-${key}`,
        email: author.email ?? `${key}@${emailHost}`,
        profile_image: imageUrl(`starter-kit-author-${key}`, 400, 400),
        bio: author.bio,
        website: author.website ?? null,
        status: "active",
        visibility: "public",
        created_at: createdAt,
        updated_at: createdAt
    }));
    const userId = new Map(Object.keys(content.authors).map((key, i) => [key, users[i].id]));

    /* Posts and pages */
    const posts = [];
    const postsMeta = [];
    const postsAuthors = [];
    const postsTags = [];
    const slugs = new Set();

    const add = (type, slug, fields, { authors = [], tags = [], caption } = {}) => {
        if (slugs.has(slug)) throw new Error(`Two demo posts share the address "${slug}"`);
        slugs.add(slug);
        const id = oid(`${type}:${slug}`);
        const published = now - (posts.length + 1) * DAY;
        posts.push({
            id, uuid: uuid(`${type}:${slug}`), comment_id: id, slug, type,
            status: "published", visibility: "public", featured: 0,
            email_recipient_filter: "all", show_title_and_feature_image: 1,
            created_at: iso(published - DAY / 12), updated_at: iso(published), published_at: iso(published),
            ...fields
        });
        if (caption) postsMeta.push({ id: oid(`meta:${slug}`), post_id: id, feature_image_caption: caption });
        authors.filter((key) => key !== "owner").forEach((key, i) => {
            if (!userId.has(key)) throw new Error(`Unknown author "${key}" in "${fields.title}"`);
            postsAuthors.push({ id: oid(`author:${slug}:${i}`), post_id: id, author_id: userId.get(key), sort_order: i });
        });
        tags.forEach((row, i) => {
            postsTags.push({ id: oid(`tag:${slug}:${i}`), post_id: id, tag_id: row.id, sort_order: i });
        });
    };

    for (const { group, post, internal } of chosen) {
        const slug = post.slug || slugify(post.title);
        add("post", slug, {
            title: post.title,
            html: postHtml(post, group, internal ? siteAr.words : words),
            custom_excerpt: post.excerpt || null,
            feature_image: post.image === false ? null : post.image || imageUrl(`starter-kit-${slug.replace(/-\d+$/, "")}`, 1200, 630),
            featured: post.featured ? 1 : 0,
            visibility: post.visibility || "public"
        }, {
            authors: post.authors, caption: post.caption,
            tags: [tagRows.get(group.tag), ...(internal ? [tag("hash-ar", internal)] : [])]
        });
    }

    const publicTags = [...tagRows.values()].filter((row) => row.visibility === "public");
    const tagLinks = publicTags.map((row) => `<a href="/tag/${row.slug}/">${escapeHtml(row.name)}</a>`).join(lang === "ar" ? "، " : ", ");
    for (const page of base.pages({ site: escapeHtml(site), own, count: chosen.length, tagLinks })) {
        add("page", page.slug, {
            title: page.slug === "about" && !own ? page.title.replace(escapeHtml(site), site) : page.title,
            html: blocksToHtml(page.blocks),
            custom_excerpt: page.excerpt.replace(escapeHtml(site), site),
            feature_image: page.featureImage ? imageUrl(`starter-kit-${page.featureImage}`, 1600, 900) : null
        });
    }
    // The home page shows pages tagged #feature as cards, oldest first.
    [...base.features({ own })].reverse().forEach(([title, excerpt], i, list) => {
        add("page", `feature-${list.length - i}`, { title, html: `<p>${excerpt}</p>`, custom_excerpt: excerpt, feature_image: null },
            { tags: [tag("hash-feature", "#feature")] });
    });

    /* A small set leaves some posts out, so links to them become plain text. */
    for (const post of posts) {
        post.html = post.html.replace(/<a href=(["'])\/([^"'/#]+)\/\1>(.*?)<\/a>/g, (link, quote, slug, text) => (slugs.has(slug) ? link : text));
    }

    /* Settings: left out unless asked for, so a client's own are never changed. */
    const menu = (items) => JSON.stringify(items.map(([label, url]) => ({ label, url })));
    const settingValues = !withSettings ? {} : {
        title: site,
        description: content.description,
        locale: words.locale,
        accent_color: brief?.accent ?? ACCENT,
        cover_image: imageUrl("starter-kit-cover", 2000, 1200),
        navigation: menu([
            [words.home, "/"], [words.about, "/about/"],
            ...(own ? [[words.guide, "/demo-guide/"], [words.tags, "/tags/"]] : publicTags.slice(0, 3).map((row) => [row.name, `/tag/${row.slug}/`]))
        ]),
        secondary_navigation: menu([[words.cookies, "/cookies-policy/"], [words.privacy, "/privacy-policy/"], [words.terms, "/terms-and-conditions/"]]),
        comments_enabled: "all"
    };
    const settings = Object.entries(settingValues).map(([key, value]) => ({
        id: oid(`setting:${key}`), key, value,
        group: key === "comments_enabled" ? "comments" : "site",
        type: key.includes("navigation") ? "array" : "string",
        created_at: createdAt, updated_at: createdAt
    }));

    return {
        db: [{
            meta: { exported_on: now, version: EXPORT_VERSION },
            data: {
                posts, posts_meta: postsMeta, posts_authors: postsAuthors, posts_tags: postsTags,
                tags: [...tagRows.values()], users, settings,
                roles: [authorRole],
                roles_users: users.map((user) => ({ id: oid(`role:${user.slug}`), role_id: authorRole.id, user_id: user.id }))
            }
        }]
    };
}

/** Reads <theme>/demo.json. starter-kit has none, so it gets its own posts. */
export function readBrief(themeDir) {
    const file = join(themeDir, "demo.json");
    if (!existsSync(file)) return undefined;
    try { return JSON.parse(readFileSync(file, "utf8")); }
    catch (error) { throw new Error(`Could not read ${file}: ${error.message}`); }
}

/* ---------- Command line ---------- */

const HELP = `Usage: npm run demo -w <theme> -- [count] [--lang en|ar] [--settings] [--out <file>]

  count       number of posts (starter-kit: 100, or 30 in Arabic; clients: "posts" in demo.json, or 100)
  --lang      language of the content (default: "language" in demo.json, or en)
  --settings  also set the site title, description, menus, colour and language
  --out       where to write the file (default: the theme folder)`;

function main() {
    const { values, positionals } = parseArgs({
        allowPositionals: true,
        options: { lang: { type: "string" }, settings: { type: "boolean" }, out: { type: "string" }, help: { type: "boolean", short: "h" } }
    });
    if (values.help) return console.log(HELP);
    const [count] = positionals;
    if (count !== undefined && !/^\d+$/.test(count)) throw new Error(`"${count}" is not a whole number.\n\n${HELP}`);

    const inTheme = basename(dirname(process.cwd())) === "themes";
    const themeDir = inTheme ? process.cwd() : join(REPO_ROOT, "themes", "starter-kit");
    const brief = readBrief(themeDir);
    if (!brief && basename(themeDir) !== "starter-kit") {
        console.log("No demo.json here, so this is starter-kit's own content. See tools/demo/index.mjs.");
    }

    const result = generateDemoContent({ count: count === undefined ? undefined : Number(count), lang: values.lang, settings: values.settings, brief });
    // *.ghost.*.json files are ignored by Git and left out of theme zips.
    const stamp = iso(Date.now()).slice(0, 19).replace(/[T:]/g, "-");
    const target = resolve(values.out ?? join(themeDir, `demo-content.ghost.${stamp}.json`));
    writeFileSync(target, JSON.stringify(result, null, 2) + "\n");

    const { posts, tags, users, settings } = result.db[0].data;
    const total = (type) => posts.filter((post) => post.type === type).length;
    console.log(`✓ Wrote ${target}`);
    console.log(`  ${total("post")} posts, ${total("page")} pages, ${tags.length} tags, ${users.length} authors, ${settings.length ? "with" : "without"} site settings`);
}

if (process.argv[1] && pathToFileURL(realpathSync(process.argv[1])).href === import.meta.url) {
    try { main(); }
    catch (error) { console.error(`✗ ${error.message}`); process.exitCode = 1; }
}
