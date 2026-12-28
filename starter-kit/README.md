# Starter Kit

A starter kit for building new Ghost themes.

- **Live site:** [ghost.abuein.dev](https://ghost.abuein.dev/)
- **Version:** 1.0.0 · **Ghost:** `>=6.67.0` · **Licence:** [MIT](LICENSE)
- **Author:** [Salaheddin AbuEin](https://abuein.dev/)

## Using it as a starting point

1. Copy `starter-kit/` to a new folder named after your theme.
2. Update `name`, `description` and `version` in its `package.json`.
3. Add the folder to `workspaces` in the root `package.json`, then run `npm install` at the root.
4. Replace this README using [`tools/templates/THEME-README.template.md`](../tools/templates/THEME-README.template.md).

## Features

- Plain HTML5, CSS3 and ES6+ JavaScript, with no front-end frameworks
- Responsive, mobile-first layout
- Installable PWA, with a web app manifest, a service worker and an offline page
- Standard Ghost templates: home, index, post, page, tag, author, offline and error pages
- Theme settings for contact details (`config.custom` in `package.json`)
- Arabic and English, with full right-to-left support. The direction follows **Settings → General → Publication language**
- Language button in the header, linking to the same site in the other language

## Theme settings

Customise in Ghost Admin under **Settings → Design & branding → Customize**:

- `contact_phone`, `contact_email`, `contact_address` — shown in the footer when set
- `whatsapp_number` — adds a WhatsApp link to the footer when set
- `language_link` — address of the site in the other language; adds the language button when set
- `language_label` — text of the language button; leave empty for العربية (or English on an Arabic site)

## Languages

- One Ghost site per language. Set the publication language to `ar` or `en`, then link the two sites with `language_link`.
- Every text in the templates goes through `{{t}}`. Add new texts to both `locales/en.json` and `locales/ar.json`.
- To show a single post in the other language, give it the internal tag `#ar` or `#en`.
- In CSS, use logical properties (`margin-inline-start`, not `margin-left`), so both directions work.
- `app.webmanifest` cannot be translated by Ghost: set its `lang`, `name` and `description` for each client.

## Getting started

From the repo root (one-off setup is in the [main README](../README.md#getting-started)):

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

## Offline page

Create a page with the slug `offline` in Ghost Admin. `page-offline.hbs` is used for it automatically, and the service worker saves it for offline use.

## Credits

Designed and built by **[Salaheddin AbuEin](https://abuein.dev/)**. Part of the [ghost-themes](../README.md) collection.

## Licence

[MIT](LICENSE) © 2024-2026 Salaheddin AbuEin