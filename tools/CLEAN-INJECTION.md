# clean-injection

Finds and removes injected code from the **Code injection** fields (header and footer) of every post, page and tag on a Ghost site, using the Admin API. Needs Node 22 or later, no dependencies.

Run everything from the repo root. The commands are the same in PowerShell, cmd, Git Bash and Linux.

## Before you start

Cleaning a site that is still open to attack only buys time. In this order:

1. Back up the Ghost database.
2. Update Ghost to the latest version (anything below 6.19.1 is open to CVE-2026-26980).
3. Reset all authentication, regenerate staff access tokens, change staff passwords, and rotate third-party keys (Stripe, email provider).
4. Delete staff users, integrations and webhooks you don't recognise.
5. Re-upload the theme from this repo.

## Set-up

In Ghost Admin, go to **Settings → Integrations**, add a custom integration and copy its **Admin API key**. Create one env file per site at the repo root, e.g. `.env.mysite`:

```ini
GHOST_ADMIN_URL=https://example.com
GHOST_ADMIN_KEY=your-admin-api-key
```

`.env*` is ignored by Git. Never commit the key.

## Commands

**1. Scan** (read-only): backs up the content and lists every distinct snippet found.

```bash
node --env-file=.env.mysite tools/clean-injection.mjs scan
```

**2. Dry run**: shows what would change, using text from the bad snippet, such as its domain.

```bash
node --env-file=.env.mysite tools/clean-injection.mjs clean --contains bad-domain.com
```

**3. Apply**: the same command with `--apply` writes the changes.

```bash
node --env-file=.env.mysite tools/clean-injection.mjs clean --contains bad-domain.com --apply
```

Then run the scan again to confirm nothing is left.

## Options

| Option | What it does |
| --- | --- |
| `--contains <text>` | Removes whole `<script>` elements containing the text (at least 4 characters, not case-sensitive) |
| `--remove <file>` | Removes the exact text held in a file, such as a `snippet-001.txt` saved by the scan. Use it when the code isn't a `<script>` element |
| `--apply` | Writes the changes. Without it, `clean` is always a dry run |

`--contains` and `--remove` can be repeated and combined.

## Good to know

- Only matching code is removed; other code in the same field stays.
- Scripts inside the post content are listed for review, never changed.
- The site-wide fields in **Settings → Code injection** are not covered. Check them by hand.
- Both commands save a JSON copy of all posts, pages and tags to `tools/backups/` (ignored by Git). There is no restore command, so keep the database backup too.
- Backups and snippet files contain the injected code. Don't open its URLs.
- Each cleaned item gets a new "updated" date, and post-updated webhooks fire.
- If an item fails with a collision error, someone edited it at the same time. Run the command again.

## Afterwards

Delete the custom integration in Ghost Admin and the local `.env.mysite` file.