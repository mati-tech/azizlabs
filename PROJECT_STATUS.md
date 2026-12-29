# PROJECT_STATUS — Aziz Labs website

_Updated: 2026-12-29_

**T-01 is merged to `main` (PR #1, squashed).** The repo is deploy-ready; only
the owner-side Pages/DNS switches remain (see "Blocked on the owner").

## What works today
- The full site is built and generated: English (`/`) and Russian (`/ru/`)
  pages, services grid, "How we work" section, about, contact, footer.
- Polished visuals: animated aurora hero, scroll-reveal, gradient accents, build
  chips, hover effects, header nav with active-section highlighting, multi-column
  footer with back-to-top.
- Light and dark mode, responsive down to 360 px, fully readable with JS off,
  animations respect `prefers-reduced-motion`.
- SEO in place: per-language title/description, canonical, hreflang, Open
  Graph + Twitter tags, `og.png`, JSON-LD Organization, `sitemap.xml`,
  `robots.txt`.
- No external requests, no fonts, no trackers — one small same-origin CSS +
  two small same-origin JS files only.
- CI (`.github/workflows/checks.yml`) runs JS syntax checks, data-integrity
  checks, and the prerender freshness gate.

## In flight
- Nothing. Initial build is merged to `main`.

## Blocked on the owner
1. **Enable GitHub Pages** (Settings → Pages → Deploy from a branch → `main` /
   root; custom domain `azizlabs.tech`; Enforce HTTPS). The Pages REST API is
   not reachable from the build session, so this must be switched on in the
   GitHub web UI.
2. **DNS at the registrar:** apex `A` records to GitHub Pages IPs + `www` CNAME
   to `mati-tech.github.io`; a CNAME per service subdomain pointing at its host.
   (Exact records are in `README.md` → Deployment.)
3. **Lighthouse on the live URL** — scores can only be measured once the site is
   served over HTTPS at the real domain. Measured locally the page is tiny and
   has no blocking third-party resources; see below.

## Page weight (local build)
- First English page view ≈ **55 KB** (`index.html` ≈ 17 KB, `styles.css` ≈ 18 KB,
  `site-data.js` ≈ 16 KB, `app.js` ≈ 4.6 KB, `favicon.svg` ≈ 0.2 KB) — well under
  the 100 KB budget. `og.png` (~17 KB) is social-only and excluded.

## How to get Lighthouse scores (once live)
```bash
npx lighthouse https://azizlabs.tech/ --preset=desktop --view
npx lighthouse https://azizlabs.tech/ --form-factor=mobile --view
```
Target: Performance / Accessibility / Best Practices / SEO all ≥ 95.
