# CLAUDE.md

Read `AGENT.md` before doing anything. Then `improvement.md`.

Follow the hard rules (AGENT.md §6). One task per PR, Conventional Commits,
CI green before merge.

Key habit: whenever you edit `site-data.js` or `src/template.html`, run
`node tools/prerender.js` and commit the regenerated `index.html`,
`ru/index.html`, `sitemap.xml`, `robots.txt` — CI fails if they are stale.
