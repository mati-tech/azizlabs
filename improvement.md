# improvement.md — open findings

Open bugs, tech debt, and risks only. Remove an item when it is fixed. This is
not a changelog (see `CHANGELOG.md`).

| id   | severity | where | finding | fix idea | status |
|------|----------|-------|---------|----------|--------|
| I-01 | low | hosting | Lighthouse scores not yet measured on the real HTTPS domain (site not deployed). | Run Lighthouse on `https://azizlabs.tech/` after Pages + DNS are live; record in `PROJECT_STATUS.md`. | open (needs deploy) |
| I-02 | low | `og.png` | Share image uses a built-in 5×7 bitmap font (pixel look) to stay dependency-free. | If a richer image is wanted, render `tools/make-og.svg` via a vector tool at author time and commit the PNG. | open (cosmetic) |

_No functional bugs known._
