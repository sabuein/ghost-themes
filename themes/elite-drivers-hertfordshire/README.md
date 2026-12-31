# Elite Drivers Hertfordshire

A Ghost theme for airport transfer and ground transportation services.

- **Live site:** [servex.business](https://servex.business/)
- **Version:** 0.5.0 · **Ghost:** `>=6.76.0` · **Licence:** [MIT](LICENSE)
- **Author:** [Salaheddin AbuEin](https://abuein.dev/)

## Features

- Plain HTML5, CSS3 and ES6+ JavaScript, with no front-end frameworks
- Responsive, mobile-first layout
- Installable PWA, with a web app manifest, a service worker and an offline page

## Theme settings

In Ghost Admin under **Settings → Design & branding → Customize**. Each takes the address that a form service such as [Formspree](https://formspree.io/) gives you:

- `booking_form_url` — receives bookings. While empty, "Book now" shows the office phone number
- `contact_form_url` — receives enquiries. While empty, the contact form is hidden

## Getting started

From the repo root (one-off setup is in the [main README](../../README.md#getting-started)):

```bash
npm install
npm run link -w elite-drivers-hertfordshire
npm restart -w elite-drivers-hertfordshire
```

Then activate **elite-drivers-hertfordshire** in Ghost Admin under **Settings → Design & branding → Change theme**.

## Scripts

Run these inside `elite-drivers-hertfordshire/`, or from the repo root with `-w elite-drivers-hertfordshire` added.

| Command | What it does |
| --- | --- |
| `npm start` / `npm stop` / `npm restart` | Control your local Ghost |
| `npm run debug` | `ghost run -D` (foreground, development mode) |
| `npm run log` / `npm run update` | `ghost log` / `ghost update` |
| `npm run link` / `npm run unlink` | Link this theme into Ghost's `content/themes` |
| `npm run scan` | Validate with gscan |
| `npm run zip` | Write `elite-drivers-hertfordshire.zip`, ready to upload |
| `npm run scan:zip` | Zip, then validate the zip |

## Custom templates

- `custom-offline.hbs`
- `custom-service.hbs`

## Credits

Designed and built by **[Salaheddin AbuEin](https://abuein.dev/)**. Part of the [ghost-themes](../../README.md) collection.

## Licence

[MIT](LICENSE) © 2024-2026 Salaheddin AbuEin
