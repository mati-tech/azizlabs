# Aziz Labs — azizlabs.tech

The main company website for **Aziz Labs**: a single-page hub that says who we
are and lists every service as a card linking to its own subdomain.

- **Live at:** <https://azizlabs.tech>
- **Languages:** English (`/`) and Russian (`/ru/`)
- **Hosting:** GitHub Pages, served from the `main` branch, repository root.

It is deliberately plain — **HTML + CSS + vanilla JS, no framework, no bundler,
no npm dependencies, no external requests** — so it loads fast everywhere
(including inside Russia) and is easy to maintain.

---

## How it works

`site-data.js` is the single source of truth: it holds the brand config, the
list of services, the inline SVG icons, and all copy for both languages.

`tools/prerender.js` reads `site-data.js` + `src/template.html` and generates
the final static files, which **are committed** so Pages serves them directly
with no build step:

| Generated file   | What it is                          |
|------------------|-------------------------------------|
| `index.html`     | English page                        |
| `ru/index.html`  | Russian page                        |
| `sitemap.xml`    | Sitemap (both languages)            |
| `robots.txt`     | Robots + sitemap pointer            |

The pages are fully prerendered, so the site reads correctly **with JavaScript
disabled**. `app.js` only adds progressive enhancement (remembering the
visitor's language choice).

---

## Add a new service

Adding a service is a **one-entry** change:

1. Open `site-data.js`.
2. Add an entry to `SERVICES`, e.g.:

   ```js
   { id: "newthing", icon: "chart", url: "https://newthing.azizlabs.tech", status: "beta" }
   ```

   - `icon` must be a key that exists in `ICONS` (add a new inline-SVG icon
     there if you need one).
   - `status` is one of `"live"`, `"beta"`, `"soon"`. `"soon"` cards are shown
     but are not clickable.

3. Add its name + one-liner for **both** languages under `SERVICE_TEXT.en` and
   `SERVICE_TEXT.ru`, keyed by the same `id`.

4. Regenerate and commit:

   ```bash
   node tools/prerender.js
   git add -A && git commit -m "feat: add <name> service"
   ```

Run `node tools/check-data.js` to confirm the data is consistent (it is also
run in CI).

---

## Local preview

No install step — just serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000/  and  http://localhost:8000/ru/
```

Useful commands:

```bash
node tools/prerender.js          # regenerate the pages
node tools/prerender.js --check  # fail if committed files are stale (CI uses this)
node tools/check-data.js         # TEXT-key parity + SERVICES field checks
node tools/make-og.js            # regenerate og.png (1200x630 share image)
```

---

## Continuous integration

`.github/workflows/checks.yml` runs on every push and pull request:

- `node --check` on every `.js` file,
- `node tools/check-data.js` — every `TEXT` key exists in both `en` and `ru`,
  and every `SERVICES` entry has all its fields,
- `node tools/prerender.js --check` — the committed generated files are up to
  date.

Keep CI green before merging.

---

## Deployment

### 1. GitHub Pages settings

In the repository: **Settings → Pages**

- **Source:** Deploy from a branch
- **Branch:** `main`, folder `/ (root)`
- **Custom domain:** `azizlabs.tech` (the `CNAME` file already pins this)
- **Enforce HTTPS:** on

An empty `.nojekyll` file is committed so Pages serves files as-is (no Jekyll).

### 2. DNS (at the domain registrar)

Apex domain `azizlabs.tech` → GitHub Pages:

| Type  | Name | Value               |
|-------|------|---------------------|
| A     | `@`  | `185.199.108.153`   |
| A     | `@`  | `185.199.109.153`   |
| A     | `@`  | `185.199.110.153`   |
| A     | `@`  | `185.199.111.153`   |
| CNAME | `www`| `mati-tech.github.io` |

Each **service subdomain** (`studio`, `academy`, `jobs`, `btc`, `behuman`,
`expenses`, `mati`) is a separate `CNAME` record at the registrar pointing to
wherever that service is hosted.

---

## Project files

```
index.html          ru/index.html        # generated pages (committed)
sitemap.xml         robots.txt           # generated SEO files (committed)
styles.css          app.js               # styles + progressive-enhancement JS
site-data.js                             # single source of truth (config, services, copy)
favicon.svg         og.png               # brand assets
src/template.html                        # page template for the prerenderer
tools/prerender.js  tools/check-data.js  # build + validation
tools/make-og.js    tools/og-font.js     # og.png generator (pure Node)
CNAME  .nojekyll  .gitignore             # hosting config
.github/workflows/checks.yml             # CI
```

Contributor coordination files (`AGENT.md`, `PROJECT_STATUS.md`,
`improvement.md`, `CHANGELOG.md`, `CLAUDE.md`, `masterplan.md`) describe how
multiple people/agents work on this repo without colliding.
