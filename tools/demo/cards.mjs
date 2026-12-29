/*
  tools/demo/cards.mjs: turns demo blocks into the HTML that Ghost's importer
  reads as editor cards. A block is an array: ["p", html], ["img", seed, alt, ...].
*/

const PICSUM = "https://picsum.photos";

export const imageUrl = (seed, width, height) => `${PICSUM}/seed/${seed}/${width}/${height}`;

export const escapeHtml = (value) =>
    String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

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
        `<span class="kg-signup-card-success" style="color: #111111;">${escapeHtml(signup.success || "Email sent! Check your inbox to complete your signup.")}</span>` +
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

export function blocksToHtml(blocks = []) {
    return blocks.map((block) => renderBlock(block)).join("\n");
}
