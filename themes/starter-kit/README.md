# Starter Kit

A starter kit for building new Ghost themes.

- **Live site:** [ghost.abuein.dev](https://ghost.abuein.dev/)
- **Version:** 1.0.0 · **Ghost:** `>=6.76.0` · **Licence:** [MIT](LICENSE)
- **Author:** [Salaheddin AbuEin](https://abuein.dev/)

## Using it as a starting point

1. Copy `themes/starter-kit/` to a new folder in `themes/`, named after your theme.
2. In its `package.json`, set `name` to the folder name, then update `description`, `version`, `homepage` and `repository.directory`.
3. Change the look in section 1 at the top of `assets/css/screen.css`: colours, corners, fonts and spacing.
4. Run `npm install` at the repo root, so npm finds the new theme.
5. Replace this README using [`tools/templates/THEME-README.template.md`](../../tools/templates/THEME-README.template.md).

## Features

- Plain HTML5, CSS3 and ES6+ JavaScript, with no front-end frameworks
- Responsive, mobile-first layout
- Installable PWA, with a web app manifest, a service worker and an offline page
- Standard Ghost templates: home, index, post, page, tag, author, offline and error pages
- Home page made of separate parts, one line each in `home.hbs`: remove or reorder the lines
- Light and dark colours, with a button for visitors
- Theme settings (`config.custom` in `package.json`)
- Arabic and English, with full right-to-left support. The direction follows **Settings → General → Publication language**
- Language button in the header, linking to the same site in the other language

## Theme settings

Customise in Ghost Admin under **Settings → Design & branding → Customize**:

- `home_page_top` — cover image beside the site title, or behind it
- `color_mode` — colours on a visitor's first view: same as their device, light or dark
- `contact_phone`, `contact_email`, `contact_address` — shown in the footer when set
- `whatsapp_number` — adds a WhatsApp link to the footer when set
- `language_link` — address of the site in the other language; adds the language button when set
- `language_label` — text of the language button; leave empty for العربية (or English on an Arabic site)

The accent colour, logo, cover image and fonts come from **Design & branding → Brand** in Ghost Admin.

## Feature cards

Create a page for each card and give it the internal tag `#feature`. The page title and excerpt become the card, which links to the page. Up to four are shown. With no such pages, the section is not shown.

## Optional parts

Each part is one file in `partials/`. To switch one on, take its line out of the comment. To drop one, delete its file and its line.

| Part | Where its line is | Shows when |
| --- | --- | --- |
| `loop-tags` | `home.hbs` | The site has tags |
| `tiers` | `home.hbs` | Memberships are on. Paid plans also need Stripe |
| `recommendations` | `home.hbs` | Recommendations are on in Ghost Admin |
| `related-posts` | `post.hbs` | Other posts share the main tag |
| `comment-count` | `partials/post-card.hbs` | Comments are on and the post has some |
| `member-count` | `partials/cta-signup.hbs` | Memberships are on |

Two more files need no line. `content-cta` is the message on members-only posts, and `navigation` shows menu icons if Ghost's beta for them is on.

## Helpers page

`custom-helpers.hbs` shows the Ghost helpers with live results, and the optional parts below them. Create a page in Ghost Admin, choose the **Helpers** template and open the preview. Leave the page as a draft. Delete the file before giving the theme to a client, if you like: nothing else uses it.

## Colours and fonts

- If you change `--bg` in `screen.css`, change `data-light` and `data-dark` in `default.hbs` to match. They colour the browser's address bar.
- The font is IBM Plex Sans Arabic, which covers Latin and Arabic ([licence](assets/fonts/LICENSE.txt)). To replace it, change the files in `assets/fonts/`, the `@font-face` rules in `screen.css` and the list in `service-worker.mjs`.
- Raise `VERSION` in `service-worker.mjs` with every release.

## Languages

- One Ghost site per language. Set the publication language to `ar` or `en`, then link the two sites with `language_link`.
- Every text in the templates goes through `{{t}}`. Add new texts to both `locales/en.json` and `locales/ar.json`.
- To show a single post in the other language, give it the internal tag `#ar` or `#en`.
- In CSS, use logical properties (`margin-inline-start`, not `margin-left`), so both directions work.
- `app.webmanifest` cannot be translated by Ghost: set its `lang`, `name` and `description` for each client.

## Getting started

From the repo root (one-off setup is in the [main README](../../README.md#getting-started)):

```bash
npm install
npm run link -w starter-kit
npm restart -w starter-kit
```

Then activate **starter-kit** in Ghost Admin under **Settings → Design & branding → Change theme**.

## Scripts

Run these inside `starter-kit/`, or from the repo root with `-w starter-kit` added.

| Command | What it does |
| --- | --- |
| `npm start` / `npm stop` / `npm restart` | Control your local Ghost |
| `npm run debug` | `ghost run -D` (foreground, development mode) |
| `npm run log` / `npm run update` | `ghost log` / `ghost update` |
| `npm run link` / `npm run unlink` | Link this theme into Ghost's `content/themes` |
| `npm run scan` | Validate with gscan |
| `npm run zip` | Write `starter-kit.zip`, ready to upload |
| `npm run scan:zip` | Zip, then validate the zip |
| `npm run demo` | Generate Ghost demo content (`npm run demo -- 100`) |

## Install as an app

- **Computers:** Chrome and Edge draw their own button through the `<install>` element (`partials/install.hbs`).
- **Android:** the theme's own button appears in the menu once the browser is ready to install.
- **iPhone and iPad:** a one-time tip explains "Add to Home Screen" (`partials/install-tip.hbs`).

For each client, change these in `app.webmanifest`: the names, description and colours, the shortcut names, and the two screenshots in `assets/images/` (1280 × 800 and 780 × 1688). Replace the app icons too. Shortcuts open when someone right-clicks or long-presses the app icon.

## Offline page

Create a page with the slug `offline` in Ghost Admin. `page-offline.hbs` is used for it automatically, and the service worker saves it for offline use.

## Credits

Designed and built by **[Salaheddin AbuEin](https://abuein.dev/)**. Part of the [ghost-themes](../../README.md) collection.

## Licence

[MIT](LICENSE) © 2024-2026 Salaheddin AbuEin