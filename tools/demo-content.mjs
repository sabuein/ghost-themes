#!/usr/bin/env node
/*
  tools/demo-content.mjs: build Ghost-importable demo content for starter-kit.

  Usage:
    node tools/demo-content.mjs [count] [output]

    count   number of demo posts to include (0-100, default 100)
    output  path for the JSON file (default themes/starter-kit/demo-content.ghost.<timestamp>.json)

  As a module:
    import { generateDemoContent, writeDemoContent } from "./tools/demo-content.mjs";

    const importData = generateDemoContent(100);   // { db: [{ meta, data }] }
    writeDemoContent(25, "themes/starter-kit/demo-25.ghost.json");

  The generated file can be imported in Ghost Admin under Settings -> Advanced -> Import.
  It contains posts, pages, tags, authors (staff users), roles and site settings,
  but no products, newsletters or theme settings. Posts carry `html` only; Ghost
  converts it to Lexical on import.

  Copyright (c) 2026 Salaheddin AbuEin <salaheddin@abuein.dev>
  https://abuein.dev/
  SPDX-License-Identifier: MIT
*/

import { createHash } from "node:crypto";
import { realpathSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { clusters1 } from "./demo-content-clusters-1.mjs";
import { clusters2 } from "./demo-content-clusters-2.mjs";

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = resolve(SCRIPT_DIR, "..");

const CLUSTERS = [...clusters1, ...clusters2];
const MAX_POSTS = CLUSTERS.reduce((total, cluster) => total + cluster.posts.length, 0);

const EXPORT_VERSION = "6.67.0";
const PICSUM = "https://picsum.photos";

const OWNER = "owner";

// Author personas. `owner` matches the owner of the exported site so the
// importer maps those posts to the site owner instead of creating a duplicate.
// The other four are fictional, as the demo posts say.
const AUTHORS = {
    owner: {
        name: "Salaheddin AbuEin",
        slug: "salaheddin",
        email: "salaheddin@abuein.dev",
        role: "Administrator",
        bio: "Designer and developer behind starter-kit and the other themes in this repository. Writes about Ghost, themes and the open web.",
        website: "https://abuein.dev/"
    },
    layla: {
        name: "Layla Haddad",
        slug: "layla-haddad",
        email: "layla@starter-kit.example",
        role: "Author",
        bio: "Front-end designer writing about design systems, CSS and typography. Cares about the details readers feel before they notice.",
        website: null
    },
    noor: {
        name: "Noor Mansour",
        slug: "noor-mansour",
        email: "noor@starter-kit.example",
        role: "Author",
        bio: "Accessibility engineer and front-end developer. Believes the web should work for everyone, by default.",
        website: null
    },
    omar: {
        name: "Omar Khalil",
        slug: "omar-khalil",
        email: "omar@starter-kit.example",
        role: "Author",
        bio: "Performance and platform engineer who likes making publishing infrastructure fast, boring and reliable.",
        website: null
    },
    samira: {
        name: "Samira Odeh",
        slug: "samira-odeh",
        email: "samira@starter-kit.example",
        role: "Author",
        bio: "Writer and editor covering independent publishing, membership and the craft of keeping readers.",
        website: null
    }
};

// Tag names and descriptions, keyed by cluster key. The slug comes from
// cluster.tag (which is what posts are tagged with).
const TAGS = {
    showcase: {
        name: "Starter Kit",
        description: "Posts about the starter-kit theme itself: what it includes, how it works and how to use it as the base for a new Ghost theme."
    },
    "getting-started": {
        name: "Getting Started",
        description: "From an empty folder to a running local Ghost site: install, theme upload and first steps."
    },
    "theme-development": {
        name: "Theme Development",
        description: "Handlebars templates, helpers, routing and validation: what you need to build or customise a Ghost theme."
    },
    pwa: {
        name: "Progressive Web Apps",
        description: "Installing a Ghost site as an app, service workers, offline pages and the web app manifest."
    },
    performance: {
        name: "Performance",
        description: "Loading, rendering and shipping less: practical web performance for a Ghost publication."
    },
    accessibility: {
        name: "Accessibility",
        description: "Screens, keyboards and assistive technology: building themes and sites that work for everyone."
    },
    "design-css": {
        name: "Design & CSS",
        description: "Typography, layout, colour and modern CSS for Ghost themes."
    },
    publishing: {
        name: "Publishing",
        description: "Writing, editing and running a publication on Ghost."
    },
    membership: {
        name: "Membership",
        description: "Members, subscriptions, newsletters and paywalls on Ghost."
    },
    "field-notes": {
        name: "Field Notes",
        description: "Short observations from building, testing and living with Ghost themes."
    }
};

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------

const digest = (value) => createHash("sha1").update(String(value)).digest("hex");

// Deterministic 24-character ObjectId-like id.
const oid = (namespace) => digest(`starter-kit-demo:${namespace}`).slice(0, 24);

// Deterministic UUID v4-shaped string.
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

const escapeHtml = (value) =>
    String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

// Mirrors @tryghost/string slugify for the ASCII titles used here.
function slugify(value) {
    return String(value || "")
        .replace(/£/g, "-")
        .replace(/(\s|\.|@|:|\/|\?|#|\[|\]|!|\$|&|\(|\)|\*|\+|,|;|=|\\|%|<|>|\||\^|~|"|\{|\}|`|–|—)/g, "-")
        .replace(/'/g, "")
        .toLowerCase()
        .replace(/-+/g, "-")
        .replace(/^-+|-+$/g, "")
        .trim();
}

const imageUrl = (seed, width, height) => `${PICSUM}/seed/${seed}/${width}/${height}`;

const iso = (ms) => new Date(ms).toISOString();
const DAY = 24 * 60 * 60 * 1000;

// ---------------------------------------------------------------------------
// Card HTML
// ---------------------------------------------------------------------------

function renderImage([, seed, alt, caption, width]) {
    const [w, h] =
        width === "full" ? [2000, 1000] : width === "wide" ? [1600, 900] : [1200, 800];
    const widthClass = width === "wide" || width === "full" ? ` kg-width-${width}` : "";
    const hasCaption = caption ? " kg-card-hascaption" : "";
    return (
        `<figure class="kg-card kg-image-card${widthClass}${hasCaption}">` +
        `<img class="kg-image" src="${imageUrl(seed, w, h)}" alt="${escapeHtml(alt || "")}" width="${w}" height="${h}" loading="lazy">` +
        (caption ? `<figcaption>${caption}</figcaption>` : "") +
        `</figure>`
    );
}

function renderGallery([, seeds, caption]) {
    const rows = [];
    for (let i = 0; i < seeds.length; i += 3) {
        rows.push(seeds.slice(i, i + 3));
    }
    const rowsHtml = rows
        .map(
            (row) =>
                `<div class="kg-gallery-row">${row
                    .map(
                        (seed) =>
                            `<div class="kg-gallery-image"><img src="${imageUrl(seed, 600, 400)}" width="600" height="400" loading="lazy" alt=""></div>`
                    )
                    .join("")}</div>`
        )
        .join("");
    return (
        `<figure class="kg-card kg-gallery-card kg-width-wide">` +
        `<div class="kg-gallery-container">${rowsHtml}</div>` +
        (caption ? `<figcaption>${caption}</figcaption>` : "") +
        `</figure>`
    );
}

function renderCallout([, emoji, html, color]) {
    return (
        `<div class="kg-card kg-callout-card kg-callout-card-${color || "blue"}">` +
        (emoji ? `<div class="kg-callout-emoji">${emoji}</div>` : "") +
        `<div class="kg-callout-text">${html}</div>` +
        `</div>`
    );
}

function renderToggle([, heading, content]) {
    return (
        `<div class="kg-card kg-toggle-card" data-kg-toggle-state="close">` +
        `<div class="kg-toggle-heading">` +
        `<h4 class="kg-toggle-heading-text">${escapeHtml(heading)}</h4>` +
        `<button class="kg-toggle-card-icon" type="button" aria-label="Toggle"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M23.25 7.311 12.53 18.03a.749.749 0 0 1-1.06 0L.75 7.311"/></svg></button>` +
        `</div>` +
        `<div class="kg-toggle-content">${escapeHtml(content)}</div>` +
        `</div>`
    );
}

function renderButton([, text, url]) {
    return (
        `<div class="kg-card kg-button-card kg-align-left">` +
        `<a href="${escapeHtml(url)}" class="kg-btn kg-btn-accent">${escapeHtml(text)}</a>` +
        `</div>`
    );
}

function renderBookmark([, bookmark]) {
    const {
        url,
        title,
        description,
        publisher,
        author,
        icon,
        thumbnail,
        caption
    } = bookmark;
    const figureClass = `kg-card kg-bookmark-card${caption ? " kg-card-hascaption" : ""}`;
    // Publisher and author classes are swapped in Ghost's bookmark markup for
    // theme backwards-compatibility, and the parser expects them that way.
    return (
        `<figure class="${figureClass}">` +
        `<a class="kg-bookmark-container" href="${escapeHtml(url)}">` +
        `<div class="kg-bookmark-content">` +
        `<div class="kg-bookmark-title">${escapeHtml(title)}</div>` +
        `<div class="kg-bookmark-description">${escapeHtml(description)}</div>` +
        `<div class="kg-bookmark-metadata">` +
        (icon ? `<img class="kg-bookmark-icon" src="${escapeHtml(icon)}" alt="">` : "") +
        (publisher ? `<span class="kg-bookmark-author">${escapeHtml(publisher)}</span>` : "") +
        (author ? `<span class="kg-bookmark-publisher">${escapeHtml(author)}</span>` : "") +
        `</div>` +
        `</div>` +
        (thumbnail
            ? `<div class="kg-bookmark-thumbnail"><img src="${escapeHtml(thumbnail)}" alt=""></div>`
            : "") +
        `</a>` +
        (caption ? `<figcaption>${caption}</figcaption>` : "") +
        `</figure>`
    );
}

function renderEmbed([, url, caption]) {
    return (
        `<figure class="kg-card kg-embed-card">` +
        `<iframe src="${escapeHtml(url)}" width="480" height="270" frameborder="0" allowfullscreen></iframe>` +
        (caption ? `<figcaption>${caption}</figcaption>` : "") +
        `</figure>`
    );
}

function renderVideo([, src, caption]) {
    const thumb = imageUrl("starter-kit-video", 1280, 720);
    return (
        `<figure class="kg-card kg-video-card" data-kg-thumbnail="${thumb}">` +
        `<div class="kg-video-container">` +
        `<video src="${escapeHtml(src)}" width="1280" height="720" playsinline preload="metadata" style="aspect-ratio: 1280 / 720; background: transparent url('${thumb}') 50% 50% / cover no-repeat;"></video>` +
        `<div class="kg-video-overlay"><button class="kg-video-large-play-icon" type="button" aria-label="Play video"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M23.14 10.608 2.253.164A1.559 1.559 0 0 0 0 1.557v20.887a1.558 1.558 0 0 0 2.253 1.392L23.14 13.393a1.557 1.557 0 0 0 0-2.785Z"/></svg></button></div>` +
        `<div class="kg-video-player-container"><div class="kg-video-player">` +
        `<button class="kg-video-play-icon" type="button" aria-label="Play video"></button>` +
        `<span class="kg-video-current-time">0:00</span>` +
        `<div class="kg-video-time">/<span class="kg-video-duration">0:05</span></div>` +
        `</div></div>` +
        `</div>` +
        (caption ? `<figcaption>${caption}</figcaption>` : "") +
        `</figure>`
    );
}

function renderAudio([, src, title]) {
    const thumb = imageUrl("starter-kit-audio", 600, 400);
    return (
        `<div class="kg-card kg-audio-card">` +
        `<img src="${thumb}" alt="audio-thumbnail" class="kg-audio-thumbnail" width="600" height="400">` +
        `<div class="kg-audio-player-container">` +
        `<audio src="${escapeHtml(src)}" preload="metadata"></audio>` +
        `<div class="kg-audio-title">${escapeHtml(title)}</div>` +
        `<div class="kg-audio-player">` +
        `<button class="kg-audio-play-icon" type="button" aria-label="Play audio"></button>` +
        `<span class="kg-audio-current-time">0:00</span>` +
        `<div class="kg-audio-time">/<span class="kg-audio-duration">0:08</span></div>` +
        `</div>` +
        `</div>` +
        `</div>`
    );
}

function renderFile([, file]) {
    const { href, title, caption, fileName, fileSize } = file;
    return (
        `<div class="kg-card kg-file-card">` +
        `<a class="kg-file-card-container" href="${escapeHtml(href)}" title="Download" download>` +
        `<div class="kg-file-card-contents">` +
        `<div class="kg-file-card-title">${escapeHtml(title)}</div>` +
        (caption ? `<div class="kg-file-card-caption">${escapeHtml(caption)}</div>` : "") +
        `<div class="kg-file-card-metadata">` +
        `<div class="kg-file-card-filename">${escapeHtml(fileName)}</div>` +
        `<div class="kg-file-card-filesize">${escapeHtml(fileSize)}</div>` +
        `</div>` +
        `</div>` +
        `<div class="kg-file-card-icon"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M12 3v12m0 0-4-4m4 4 4-4"/></svg></div>` +
        `</a>` +
        `</div>`
    );
}

function renderProduct([, product]) {
    const rating = Number(product.rating) || 0;
    const stars = Array.from({ length: 5 }, (_, index) => {
        const active = index < rating ? "kg-product-card-rating-active " : "";
        return `<span class="${active}kg-product-card-rating-star">★</span>`;
    }).join("");
    return (
        `<div class="kg-card kg-product-card">` +
        `<div class="kg-product-card-container">` +
        (product.image
            ? `<img src="${escapeHtml(product.image)}" class="kg-product-card-image" loading="lazy" width="240" height="240">`
            : "") +
        `<div class="kg-product-card-title-container"><h4 class="kg-product-card-title">${escapeHtml(product.title)}</h4></div>` +
        `<div class="kg-product-card-rating">${stars}</div>` +
        `<div class="kg-product-card-description">${escapeHtml(product.description)}</div>` +
        (product.buttonText && product.buttonUrl
            ? `<a href="${escapeHtml(product.buttonUrl)}" class="kg-product-card-button kg-product-card-btn-accent" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(product.buttonText)}</span></a>`
            : "") +
        `</div>` +
        `</div>`
    );
}

function renderHeader([, header]) {
    const style = header.image ? "kg-style-image" : "kg-style-text";
    const background = header.image
        ? ` style="background-image: url(${header.image})" data-kg-background-image="${escapeHtml(header.image)}"`
        : ` data-kg-background-image=""`;
    return (
        `<div class="kg-card kg-header-card kg-width-full kg-size-large ${style}"${background}>` +
        (header.header
            ? `<h2 class="kg-header-card-header">${escapeHtml(header.header)}</h2>`
            : "") +
        (header.subheader
            ? `<h3 class="kg-header-card-subheader">${escapeHtml(header.subheader)}</h3>`
            : "") +
        (header.buttonText && header.buttonUrl
            ? `<a href="${escapeHtml(header.buttonUrl)}" class="kg-header-card-button">${escapeHtml(header.buttonText)}</a>`
            : "") +
        `</div>`
    );
}

function renderSignup([, signup]) {
    const buttonText = signup.buttonText || "Subscribe";
    return (
        `<div class="kg-card kg-signup-card kg-layout-wide kg-align-center" data-lexical-signup-form style="background-color: #f4f4f5;">` +
        `<div class="kg-signup-card-content">` +
        `<div class="kg-signup-card-text kg-align-center">` +
        (signup.header
            ? `<h2 class="kg-signup-card-heading">${escapeHtml(signup.header)}</h2>`
            : "") +
        (signup.subheader
            ? `<h3 class="kg-signup-card-subheading">${escapeHtml(signup.subheader)}</h3>`
            : "") +
        `<form class="kg-signup-card-form" data-members-form="signup">` +
        `<div class="kg-signup-card-fields">` +
        `<input class="kg-signup-card-input" id="email" data-members-email type="email" required="true" placeholder="jamie@example.com">` +
        `<button class="kg-signup-card-button" style="background-color: #15171a; color: #ffffff;" type="submit"><span class="kg-signup-card-button-default">${escapeHtml(buttonText)}</span></button>` +
        `</div>` +
        `<span class="kg-signup-card-success" style="color: #111111;">Email sent! Check your inbox to complete your signup.</span>` +
        `</form>` +
        (signup.disclaimer
            ? `<p class="kg-signup-card-disclaimer">${escapeHtml(signup.disclaimer)}</p>`
            : "") +
        `</div>` +
        `</div>` +
        `</div>`
    );
}

function renderBlock(block) {
    const [kind] = block;
    switch (kind) {
        case "h2":
            return `<h2>${escapeHtml(block[1])}</h2>`;
        case "h3":
            return `<h3>${escapeHtml(block[1])}</h3>`;
        case "p":
            return `<p>${block[1]}</p>`;
        case "ul":
            return `<ul>${block[1].map((item) => `<li>${item}</li>`).join("")}</ul>`;
        case "ol":
            return `<ol>${block[1].map((item) => `<li>${item}</li>`).join("")}</ol>`;
        case "quote":
            return `<blockquote><p>${escapeHtml(block[1])}</p></blockquote>`;
        case "hr":
            return `<hr>`;
        case "code":
            return `<pre><code class="language-${escapeHtml(block[1])}">${escapeHtml(block[2])}</code></pre>`;
        case "img":
            return renderImage(block);
        case "gallery":
            return renderGallery(block);
        case "callout":
            return renderCallout(block);
        case "toggle":
            return renderToggle(block);
        case "button":
            return renderButton(block);
        case "bookmark":
            return renderBookmark(block);
        case "embed":
            return renderEmbed(block);
        case "video":
            return renderVideo(block);
        case "audio":
            return renderAudio(block);
        case "file":
            return renderFile(block);
        case "product":
            return renderProduct(block);
        case "header":
            return renderHeader(block);
        case "html":
            return block[1];
        case "signup":
            return renderSignup(block);
        default:
            throw new Error(`Unknown demo block type: ${kind}`);
    }
}

function blocksToHtml(blocks = []) {
    return blocks.map((block) => renderBlock(block)).join("\n");
}

// ---------------------------------------------------------------------------
// Posts, pages and tags
// ---------------------------------------------------------------------------

function buildPostHtml(post, cluster) {
    const parts = [`<p>${post.lead}</p>`];
    if (Array.isArray(post.points) && post.points.length) {
        parts.push(`<h2>${escapeHtml(cluster.pointsTitle || "Key points")}</h2>`);
        parts.push(`<ul>${post.points.map((point) => `<li>${point}</li>`).join("")}</ul>`);
    }
    parts.push(blocksToHtml(post.blocks));
    if (post.takeaway) {
        parts.push(`<p><strong>Takeaway:</strong> ${post.takeaway}</p>`);
    }
    return parts.filter(Boolean).join("\n");
}

function pageDefinitions(count, tagRows) {
    const tagItems = tagRows
        .map((tag) => `<a href="/tag/${tag.slug}/">${escapeHtml(tag.name)}</a>`)
        .join(", ");

    const pages = [
        {
            slug: "about",
            title: "About this demo",
            excerpt: "What starter-kit is, what this demo site shows, and how to make it your own.",
            featureImage: imageUrl("starter-kit-about", 1600, 900),
            blocks: [
                ["p", `This site is the live demo for <strong>starter-kit</strong>, the minimal theme in the ghost-themes repository that exists to be cloned. It uses plain Handlebars templates, modern CSS and small ES modules, with no front-end framework.`],
                ["h2", "What is in the box"],
                ["ul", [
                    "A full set of Ghost templates: index, post, page, tag, author and error pages.",
                    "A progressive web app layer: a web app manifest, an offline page and a service worker.",
                    "Small ES modules for the interface details, each one easy to keep or delete.",
                    "Sensible defaults for accessibility, performance and dark mode."
                ]],
                ["h2", "What this demo shows"],
                ["p", `The content was generated by <code>tools/demo-content.mjs</code>: ${count} ${count === 1 ? "post" : "posts"} across ${tagRows.length} ${tagRows.length === 1 ? "tag" : "tags"}, written by five authors, with featured posts, members-only posts and every editor card in the kitchen-sink post.`],
                ["p", "Nothing here is wired to a real publication, and the people, products and companies in the posts are fictional."],
                ["h2", "Make it yours"],
                ["p", "Clone starter-kit, rename the folder, change the <code>package.json</code> name and description, and replace this content with your own. The README explains the rest."],
                ["button", "Read the demo guide", "/demo-guide/"]
            ]
        },
        {
            slug: "demo-guide",
            title: "Demo guide",
            excerpt: "A short tour of the site: what to open first and what each part of the starter-kit demo is there to show.",
            featureImage: imageUrl("starter-kit-demo-guide", 1600, 900),
            blocks: [
                ["p", "This page is a map for the demo. Everything linked below exists on this site and was generated with the starter-kit tooling."],
                ["h2", "Start with the card reference"],
                ["p", `Open <a href="/every-ghost-editor-card-demonstrated/">Every Ghost editor card, demonstrated</a> to see every editor card and text style the theme styles, including images, galleries, callouts, toggles, buttons, bookmarks, embeds and the signup card.`],
                ["h2", "Browse the site"],
                ["ul", [
                    `<a href="/tags/">Browse by tag</a> to see the topics and their tag pages.`,
                    `Open an <a href="/author/layla-haddad/">author page</a> to see the author template.`,
                    `<a href="/offline/">The offline page</a> is what visitors see when the service worker cannot reach the network.`,
                    `The <a href="/tag/membership/">Membership</a> tag contains members-only and paid posts so you can check the paywall.`
                ]],
                ["h2", "Try the app features"],
                ["p", "Install the site from the browser menu, switch to dark mode, use the search button and reload while offline. Those behaviours come from the small modules in <code>assets/js/mods</code>."],
                ["h2", "How this content was made"],
                ["p", "Every post, page, tag, author and setting on this site is produced by <code>tools/demo-content.mjs</code>. Run it with a number to generate a smaller set of posts for a quick test."],
                ["button", "About this demo", "/about/"]
            ]
        },
        {
            slug: "offline",
            title: "You are offline",
            excerpt: "The connection dropped, but the site is still here.",
            featureImage: null,
            blocks: [
                ["p", "You are seeing this page because the site could not reach the network. The page itself was cached by the service worker, so the app still opens."],
                ["p", "Your connection may come back on its own. When it does, reload the page to see the latest posts."],
                ["button", "Go to the home page", "/"]
            ]
        },
        {
            slug: "cookies-policy",
            title: "Cookies policy",
            excerpt: "How this demo site uses cookies and similar technologies.",
            featureImage: null,
            blocks: [
                ["callout", "ℹ️", "This is sample policy text for the starter-kit demo. Replace it with your own policy before publishing a real site.", "blue"],
                ["h2", "What cookies are"],
                ["p", "Cookies are small text files stored on your device by the websites you visit. They help a site remember your choices between pages and visits."],
                ["h2", "How this site uses cookies"],
                ["p", "This demo site uses a small number of cookies for essential functionality. The theme remembers your preference for light or dark mode and whether you have dismissed the cookie notice."],
                ["p", "If you sign in as a member, Ghost sets cookies that keep you signed in. If you install the site as an app, the service worker caches pages so they can be shown offline."],
                ["h2", "Analytics and third parties"],
                ["p", "No analytics or advertising cookies are configured on this demo. A real publication should update this policy to describe the tools it uses."],
                ["h2", "Managing cookies"],
                ["p", "You can delete or block cookies in your browser settings. Blocking essential cookies may stop some parts of the site from working."],
                ["h2", "Contact"],
                ["p", "Questions about this policy can be sent to the publication's contact address."]
            ]
        },
        {
            slug: "privacy-policy",
            title: "Privacy policy",
            excerpt: "What this demo site collects, why, and what you can ask us to do about it.",
            featureImage: null,
            blocks: [
                ["callout", "ℹ️", "This is sample policy text for the starter-kit demo. Replace it with your own policy before publishing a real site.", "blue"],
                ["h2", "What this policy covers"],
                ["p", "This policy describes how this demo site handles personal information when you visit, subscribe or create a member account."],
                ["h2", "What we collect"],
                ["p", "This demo collects only what visitors choose to share: an email address when subscribing to the newsletter or creating a member account."],
                ["p", "Server logs may record technical information such as your IP address, browser and requested pages, as with most websites."],
                ["h2", "How information is used"],
                ["p", "Email addresses are used to deliver the newsletter and manage membership. They are not sold or shared for advertising."],
                ["h2", "Your rights"],
                ["p", "You can unsubscribe from emails at any time and ask for your member account to be deleted. Contact the publication to make a request."],
                ["h2", "Changes"],
                ["p", "This policy may be updated from time to time. The latest version is always published on this page."]
            ]
        },
        {
            slug: "terms-and-conditions",
            title: "Terms and conditions",
            excerpt: "The simple rules for using this demo site.",
            featureImage: null,
            blocks: [
                ["callout", "ℹ️", "This is sample policy text for the starter-kit demo. Replace it with your own terms before publishing a real site.", "blue"],
                ["h2", "Using this site"],
                ["p", "By using this site you agree to these terms. If you do not agree, please do not use the site."],
                ["h2", "Content"],
                ["p", "Posts on this demo are sample content. On a real publication, content belongs to its author and may not be reproduced without permission."],
                ["h2", "Membership"],
                ["p", "Paid memberships are billed in advance and renew until cancelled. You can cancel at any time and keep access until the end of the period you have paid for."],
                ["h2", "Liability"],
                ["p", "This site is provided as is. The publication is not liable for any loss arising from its use."],
                ["h2", "Contact"],
                ["p", "Questions about these terms can be sent to the publication's contact address."]
            ]
        },
        {
            slug: "tags",
            title: "Browse by tag",
            excerpt: "Every topic covered on this demo site, with a link to its tag page.",
            featureImage: null,
            blocks: [
                ["p", "Posts on this site are grouped under these tags. Open a tag to see its description and all of its posts."],
                ["p", tagItems || "No tags yet."]
            ]
        }
    ];

    return pages;
}

// ---------------------------------------------------------------------------
// Main builder
// ---------------------------------------------------------------------------

/**
 * Build the Ghost import document for the starter-kit demo content.
 *
 * @param {number} [count=100] number of demo posts to include (0 to 100)
 * @returns {{ db: [{ meta: { exported_on: number, version: string }, data: object }] }}
 */
export function generateDemoContent(count = MAX_POSTS) {
    if (!Number.isInteger(count) || count < 0 || count > MAX_POSTS) {
        throw new RangeError(
            `count must be an integer between 0 and ${MAX_POSTS}; received ${count}`
        );
    }

    const now = Date.now();
    const exportedOn = now;
    const createdAt = iso(now);

    // --- select posts in cluster order -------------------------------------
    const selected = [];
    for (const cluster of CLUSTERS) {
        for (const [index, post] of cluster.posts.entries()) {
            if (selected.length >= count) {
                break;
            }
            selected.push({ cluster, post, index });
        }
        if (selected.length >= count) {
            break;
        }
    }

    // --- tags ---------------------------------------------------------------
    const tagSlugs = [];
    const tagRows = [];
    for (const cluster of CLUSTERS) {
        if (!selected.some((entry) => entry.cluster === cluster)) {
            continue;
        }
        const meta = TAGS[cluster.key];
        if (!meta) {
            throw new Error(`No tag metadata for cluster "${cluster.key}"`);
        }
        const slug = slugify(cluster.tag);
        if (slug !== cluster.tag) {
            throw new Error(`Cluster tag "${cluster.tag}" does not match its slug "${slug}"`);
        }
        const accent = slugify(meta.name) === slug;
        if (!accent) {
            throw new Error(`Tag name "${meta.name}" slugifies to "${slugify(meta.name)}", expected "${slug}"`);
        }
        if (!tagSlugs.includes(slug)) {
            tagSlugs.push(slug);
            tagRows.push({
                id: oid(`tag:${slug}`),
                name: meta.name,
                slug,
                description: meta.description
            });
        }
    }
    const tagBySlug = new Map(tagRows.map((tag) => [tag.slug, tag]));

    // --- users and roles ----------------------------------------------------
    // The `owner` key is deliberately not emitted as a user: Ghost's importer
    // falls back to the site owner for posts without a resolvable author, so
    // owner-authored posts attach to whoever owns the site the file is imported
    // into. Emitting a user row would create a duplicate administrator account
    // on any site whose owner has a different email.
    const authorKeys = Object.keys(AUTHORS).filter((key) => key !== OWNER);
    const roleNames = [...new Set(authorKeys.map((key) => AUTHORS[key].role))];

    const roles = roleNames.map((name) => ({
        id: oid(`role:${name}`),
        name,
        description: name === "Administrator" ? "Administrators" : "Authors",
        created_at: createdAt,
        updated_at: createdAt
    }));
    const roleByName = new Map(roles.map((role) => [role.name, role]));

    const users = authorKeys.map((key) => {
        const author = AUTHORS[key];
        return {
            id: oid(`user:${key}`),
            name: author.name,
            slug: author.slug,
            password: `not-a-real-password-${key}`,
            email: author.email,
            profile_image: imageUrl(`starter-kit-author-${key}`, 400, 400),
            cover_image: null,
            bio: author.bio,
            website: author.website ?? null,
            location: null,
            facebook: null,
            twitter: null,
            threads: null,
            bluesky: null,
            mastodon: null,
            tiktok: null,
            youtube: null,
            instagram: null,
            linkedin: null,
            accessibility: null,
            status: "active",
            locale: null,
            visibility: "public",
            meta_title: null,
            meta_description: null,
            tour: null,
            last_seen: null,
            comment_notifications: 1,
            free_member_signup_notification: 1,
            paid_subscription_started_notification: 1,
            paid_subscription_canceled_notification: 0,
            mention_notifications: 1,
            recommendation_notifications: 1,
            milestone_notifications: 1,
            donation_notifications: 1,
            gift_subscription_notifications: 1,
            created_at: createdAt,
            updated_at: createdAt
        };
    });
    const userByKey = new Map(authorKeys.map((key, index) => [key, users[index]]));

    const rolesUsers = authorKeys.map((key) => {
        const author = AUTHORS[key];
        return {
            id: oid(`role-user:${key}`),
            role_id: roleByName.get(author.role).id,
            user_id: userByKey.get(key).id
        };
    });

    // --- posts --------------------------------------------------------------
    const postRows = [];
    const postMetaRows = [];
    const postAuthorRows = [];
    const postTagRows = [];

    const ids = new Set();
    const addId = (id) => {
        if (ids.has(id)) {
            throw new Error(`Duplicate id generated: ${id}`);
        }
        ids.add(id);
        return id;
    };

    for (const [index, entry] of selected.entries()) {
        const { cluster, post } = entry;
        const slug = slugify(post.title);
        const id = addId(oid(`post:${cluster.key}:${index}`));
        const publishedMs = now - (index + 1) * DAY;
        const publishedAt = iso(publishedMs);
        const createdMs = publishedMs - 2 * 60 * 60 * 1000;
        const html = buildPostHtml(post, cluster);

        const featureImage =
            post.image === false
                ? null
                : typeof post.image === "string"
                  ? post.image
                  : imageUrl(`starter-kit-${slug}`, 1200, 630);

        postRows.push({
            id,
            uuid: uuid(`post:${cluster.key}:${index}`),
            title: post.title,
            slug,
            mobiledoc: null,
            lexical: null,
            html,
            comment_id: id,
            plaintext: null,
            feature_image: featureImage,
            featured: post.featured ? 1 : 0,
            type: "post",
            status: "published",
            locale: null,
            visibility: post.visibility || "public",
            email_recipient_filter: "all",
            created_at: iso(createdMs),
            updated_at: publishedAt,
            published_at: publishedAt,
            custom_excerpt: post.excerpt || null,
            auto_excerpt: null,
            reading_time: null,
            codeinjection_head: null,
            codeinjection_foot: null,
            custom_template: null,
            canonical_url: null,
            newsletter_id: null,
            show_title_and_feature_image: 1
        });

        if (post.caption) {
            postMetaRows.push({
                id: addId(oid(`post-meta:${cluster.key}:${index}`)),
                post_id: id,
                og_image: null,
                og_title: null,
                og_description: null,
                twitter_image: null,
                twitter_title: null,
                twitter_description: null,
                meta_title: null,
                meta_description: null,
                email_subject: null,
                frontmatter: null,
                feature_image_alt: null,
                feature_image_caption: post.caption,
                email_only: 0
            });
        }

        const authorKeysForPost = (post.authors && post.authors.length ? post.authors : [OWNER]).filter(
            (authorKey) => {
                if (authorKey === OWNER) {
                    return false;
                }
                if (!userByKey.has(authorKey)) {
                    throw new Error(`Unknown author "${authorKey}" in post "${post.title}"`);
                }
                return true;
            }
        );
        authorKeysForPost.forEach((authorKey, authorIndex) => {
            postAuthorRows.push({
                id: addId(oid(`post-author:${cluster.key}:${index}:${authorIndex}`)),
                post_id: id,
                author_id: userByKey.get(authorKey).id,
                sort_order: authorIndex
            });
        });

        const tag = tagBySlug.get(slugify(cluster.tag));
        if (!tag) {
            throw new Error(`Missing tag row for cluster "${cluster.key}"`);
        }
        postTagRows.push({
            id: addId(oid(`post-tag:${cluster.key}:${index}`)),
            post_id: id,
            tag_id: tag.id,
            sort_order: 0
        });
    }

    // --- pages --------------------------------------------------------------
    const pages = pageDefinitions(selected.length, tagRows);
    const postSlugs = new Set(postRows.map((post) => post.slug));
    const pageSlugs = new Set();

    pages.forEach((page, pageIndex) => {
        const slug = page.slug;
        if (postSlugs.has(slug)) {
            throw new Error(`Page slug "${slug}" collides with a post slug`);
        }
        if (pageSlugs.has(slug)) {
            throw new Error(`Duplicate page slug "${slug}"`);
        }
        pageSlugs.add(slug);

        const id = addId(oid(`page:${slug}`));
        const publishedMs = now - (count + pageIndex + 1) * DAY;
        const publishedAt = iso(publishedMs);
        const createdMs = publishedMs - 2 * 60 * 60 * 1000;
        const html = blocksToHtml(page.blocks);

        postRows.push({
            id,
            uuid: uuid(`page:${slug}`),
            title: page.title,
            slug,
            mobiledoc: null,
            lexical: null,
            html,
            comment_id: id,
            plaintext: null,
            feature_image: page.featureImage || null,
            featured: 0,
            type: "page",
            status: "published",
            locale: null,
            visibility: "public",
            email_recipient_filter: "all",
            created_at: iso(createdMs),
            updated_at: publishedAt,
            published_at: publishedAt,
            custom_excerpt: page.excerpt || null,
            auto_excerpt: null,
            reading_time: null,
            codeinjection_head: null,
            codeinjection_foot: null,
            custom_template: null,
            canonical_url: null,
            newsletter_id: null,
            show_title_and_feature_image: 1
        });

        // No explicit authors row for pages: Ghost's importer falls back to the
        // site owner, the same as for owner-authored posts.
    });

    // --- tags rows ----------------------------------------------------------
    const tags = tagRows.map((tag) => ({
        id: tag.id,
        name: tag.name,
        slug: tag.slug,
        description: tag.description,
        feature_image: null,
        parent_id: null,
        visibility: "public",
        og_image: null,
        og_title: null,
        og_description: null,
        twitter_image: null,
        twitter_title: null,
        twitter_description: null,
        meta_title: null,
        meta_description: null,
        codeinjection_head: null,
        codeinjection_foot: null,
        canonical_url: null,
        accent_color: null,
        created_at: createdAt,
        updated_at: createdAt
    }));

    // --- settings -----------------------------------------------------------
    const navigation = [
        { label: "Home", url: "/" },
        { label: "About", url: "/about/" },
        { label: "Demo guide", url: "/demo-guide/" },
        { label: "Tags", url: "/tags/" }
    ];
    const secondaryNavigation = [
        { label: "Sign up", url: "#/portal/" },
        { label: "Cookies policy", url: "/cookies-policy/" },
        { label: "Privacy policy", url: "/privacy-policy/" },
        { label: "Terms and conditions", url: "/terms-and-conditions/" }
    ];

    const settingValues = [
        { group: "site", key: "title", value: "Starter Kit", type: "string", flags: "PUBLIC" },
        {
            group: "site",
            key: "description",
            value: "The live demo for starter-kit, a minimal Ghost theme built as a progressive web app.",
            type: "string",
            flags: "PUBLIC"
        },
        {
            group: "site",
            key: "meta_title",
            value: "Starter Kit — Ghost theme demo",
            type: "string",
            flags: null
        },
        {
            group: "site",
            key: "meta_description",
            value: "Explore the starter-kit demo: a minimal Ghost theme with a progressive web app, every editor card and a small set of ES modules.",
            type: "string",
            flags: null
        },
        { group: "site", key: "accent_color", value: "#FF1A75", type: "string", flags: "PUBLIC" },
        { group: "site", key: "locale", value: "en", type: "string", flags: null },
        { group: "site", key: "timezone", value: "Etc/UTC", type: "string", flags: null },
        {
            group: "site",
            key: "cover_image",
            value: imageUrl("starter-kit-cover", 2000, 1200),
            type: "string",
            flags: null
        },
        {
            group: "site",
            key: "navigation",
            value: JSON.stringify(navigation),
            type: "array",
            flags: null
        },
        {
            group: "site",
            key: "secondary_navigation",
            value: JSON.stringify(secondaryNavigation),
            type: "array",
            flags: null
        },
        { group: "comments", key: "comments_enabled", value: "all", type: "string", flags: null },
        { group: "members", key: "members_signup_access", value: "all", type: "string", flags: null },
        {
            group: "members",
            key: "default_content_visibility",
            value: "public",
            type: "string",
            flags: null
        },
        {
            group: "recommendations",
            key: "recommendations_enabled",
            value: "false",
            type: "boolean",
            flags: null
        }
    ];

    const settings = settingValues.map((setting) => ({
        id: oid(`setting:${setting.key}`),
        group: setting.group,
        key: setting.key,
        value: setting.value,
        type: setting.type,
        flags: setting.flags,
        created_at: createdAt,
        updated_at: createdAt
    }));

    return {
        db: [
            {
                meta: {
                    exported_on: exportedOn,
                    version: EXPORT_VERSION
                },
                data: {
                    benefits: [],
                    custom_theme_settings: [],
                    newsletters: [],
                    offer_redemptions: [],
                    offers: [],
                    posts: postRows,
                    posts_authors: postAuthorRows,
                    posts_meta: postMetaRows,
                    posts_products: [],
                    posts_tags: postTagRows,
                    products: [],
                    products_benefits: [],
                    roles,
                    roles_users: rolesUsers,
                    settings,
                    snippets: [],
                    stripe_prices: [],
                    stripe_products: [],
                    tags,
                    users
                }
            }
        ]
    };
}

/**
 * Write the generated import document to a file.
 *
 * @param {number} [count=100]
 * @param {string} [outputPath] absolute or relative path for the JSON file
 * @returns {string} the resolved path that was written
 */
export function writeDemoContent(count = MAX_POSTS, outputPath) {
    const document = generateDemoContent(count);
    const target = resolve(outputPath || defaultOutputPath());
    writeFileSync(target, JSON.stringify(document, null, 2) + "\n");
    return target;
}

function defaultOutputPath() {
    const stamp = new Date()
        .toISOString()
        .slice(0, 19)
        .replace("T", "-")
        .replace(/:/g, "-");
    return resolve(REPO_ROOT, "themes", "starter-kit", `demo-content.ghost.${stamp}.json`);
}

// ---------------------------------------------------------------------------
// CLI
// ---------------------------------------------------------------------------

// Rough check for links that point at a post or page not present in this
// build (possible when count is lower than 100).
function findDanglingInternalLinks(document, count) {
    const data = document.db[0].data;
    const slugs = new Set(data.posts.map((post) => post.slug));
    const tagSlugs = new Set(data.tags.map((tag) => tag.slug));
    const authorSlugs = new Set(data.users.map((user) => user.slug));
    const dangling = new Set();

    for (const post of data.posts) {
        const html = post.html || "";
        for (const match of html.matchAll(/href=["']([^"']+)["']/g)) {
            const href = match[1];
            if (!href.startsWith("/") || href.startsWith("//")) {
                continue;
            }
            const path = href.split(/[?#]/)[0];
            if (path === "/") {
                continue;
            }
            const parts = path.replace(/^\/|\/$/g, "").split("/");
            let exists;
            if (parts[0] === "tag" && parts.length === 2) {
                exists = tagSlugs.has(parts[1]);
            } else if (parts[0] === "author" && parts.length === 2) {
                exists = authorSlugs.has(parts[1]);
            } else {
                exists = slugs.has(parts[0]);
            }
            if (!exists) {
                dangling.add(`${path} (in "${post.title}")`);
            }
        }
    }
    return [...dangling];
}

function printHelp() {
    console.log(
        [
            "Usage: node tools/demo-content.mjs [count] [output]",
            "",
            `  count   number of demo posts, 0-${MAX_POSTS} (default ${MAX_POSTS})`,
            "  output  path for the JSON file (default themes/starter-kit/demo-content.ghost.<timestamp>.json)",
            "",
            "The file can be imported in Ghost Admin under Settings -> Advanced -> Import."
        ].join("\n")
    );
}

async function main() {
    const args = process.argv.slice(2);
    if (args.includes("--help") || args.includes("-h")) {
        printHelp();
        return;
    }

    let count = MAX_POSTS;
    if (args[0] !== undefined) {
        if (!/^\d+$/.test(args[0])) {
            console.error(`✗ count must be a whole number; received "${args[0]}"`);
            printHelp();
            process.exitCode = 1;
            return;
        }
        count = Number(args[0]);
        if (count > MAX_POSTS) {
            console.error(`✗ count must be between 0 and ${MAX_POSTS}; received ${count}`);
            process.exitCode = 1;
            return;
        }
    }

    const outputArg = args[1];
    const document = generateDemoContent(count);
    const target = resolve(outputArg || defaultOutputPath());
    writeFileSync(target, JSON.stringify(document, null, 2) + "\n");

    const data = document.db[0].data;
    const posts = data.posts.filter((post) => post.type === "post").length;
    const pages = data.posts.filter((post) => post.type === "page").length;

    console.log(`✓ Wrote ${target}`);
    console.log(
        `  ${posts} posts, ${pages} pages, ${data.tags.length} tags, ${data.users.length} authors, ${data.settings.length} settings`
    );

    const dangling = findDanglingInternalLinks(document, count);
    if (dangling.length) {
        console.log(
            `  Warning: ${dangling.length} internal link${dangling.length === 1 ? "" : "s"} point to post or page slugs not included at count ${count}:`
        );
        for (const item of dangling.slice(0, 10)) {
            console.log(`    - ${item}`);
        }
        if (dangling.length > 10) {
            console.log(`    ... and ${dangling.length - 10} more`);
        }
    }
}

const isMain =
    process.argv[1] &&
    pathToFileURL(realpathSync(process.argv[1])).href === import.meta.url;

if (isMain) {
    await main();
}
