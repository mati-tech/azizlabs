# Aziz Labs — Product & Service Catalogue

> **Purpose:** The human-maintained catalogue of everything listed in the Aziz Labs website's Services section.
>
> **Editing rule:** When a product or service is created, changed, launched, paused, or retired, update this file first. Keep the IDs stable; they are used to connect catalogue entries to the website.
>
> **Important implementation note:** The current website build still reads its rendered service data from `site-data.js` (see `tools/prerender.js`). This Markdown file is the central product register, but it is **not yet wired as the build-time source of truth**. Until that integration is implemented, a catalogue change must also be reflected in `site-data.js` and the generated pages. Do not assume editing this file alone updates the live website.

_Last reviewed: 2026-12-31_

## Current catalogue

The entries below were transcribed from the existing `SERVICES` and `SERVICE_TEXT` data in `site-data.js`, which currently drives the English and Russian website cards.

| ID | Product / service | Website URL | Status | Icon key |
|---|---|---|---|---|
| `studio` | Studio | https://studio.azizlabs.tech | Live | `code` |
| `academy` | Academy | https://academy.azizlabs.tech | Live | `book` |
| `jobs` | Jobs | https://jobs.azizlabs.tech | Beta | `search` |
| `btc` | BTC Forecast | https://btc.azizlabs.tech | Beta | `chart` |
| `behuman` | BeHuman | https://behuman.azizlabs.tech | Coming soon | `pen` |
| `expenses` | Expense Tracker | https://expenses.azizlabs.tech | Coming soon | `wallet` |
| `founder` | Mati Aziz | https://mati.azizlabs.tech | Live | `person` |

## Product details

### `studio` — Studio

- **Type:** Client service
- **URL:** https://studio.azizlabs.tech
- **Status:** Live
- **Icon key:** `code`
- **English description:** Custom software: websites, apps and bots, built to order.
- **Russian description:** Софт на заказ: сайты, приложения и боты.
- **Notes:** Main entry point for ordering a project.

### `academy` — Academy

- **Type:** Education platform
- **URL:** https://academy.azizlabs.tech
- **Status:** Live
- **Icon key:** `book`
- **English description:** Learn the tech industry from scratch, with courses and practice.
- **Russian description:** Освойте ИТ с нуля — курсы и практика.

### `jobs` — Jobs

- **Type:** Product
- **URL:** https://jobs.azizlabs.tech
- **Status:** Beta
- **Icon key:** `search`
- **English description:** Job-search assistant: discover jobs, track applications.
- **Russian description:** Помощник в поиске работы: находите вакансии и ведите отклики.

### `btc` — BTC Forecast

- **Type:** Product
- **URL:** https://btc.azizlabs.tech
- **Status:** Beta
- **Icon key:** `chart`
- **English description:** Bitcoin price forecasts from machine-learning models.
- **Russian description:** Прогноз цены биткоина на моделях машинного обучения.

### `behuman` — BeHuman

- **Type:** Product
- **URL:** https://behuman.azizlabs.tech
- **Status:** Coming soon
- **Icon key:** `pen`
- **English description:** Writing assistant that keeps your facts and meaning.
- **Russian description:** Помощник в письме, сохраняющий ваши факты и смысл.

### `expenses` — Expense Tracker

- **Type:** Product
- **URL:** https://expenses.azizlabs.tech
- **Status:** Coming soon
- **Icon key:** `wallet`
- **English description:** Track personal spending simply.
- **Russian description:** Простой учёт личных расходов.

### `founder` — Mati Aziz

- **Type:** Founder profile / portfolio
- **URL:** https://mati.azizlabs.tech
- **Status:** Live
- **Icon key:** `person`
- **English description:** Founder's profile and portfolio.
- **Russian description:** Профиль и портфолио основателя.

---

## How to update this catalogue

When adding a new entry, copy this template and fill every field with confirmed information. Do not invent a URL, launch status, or product claims.

```md
### `stable-id` — Product name

- **Type:** Product / Client service / Education platform / Profile
- **URL:** https://...
- **Status:** Coming soon / Beta / Live
- **Icon key:** `existing-icon-key`
- **English description:** One concise sentence for the website card.
- **Russian description:** One concise sentence for the Russian website card.
- **Notes:** Optional internal context.
```

## Status definitions

- **Coming soon:** Listed on the website, but the card is not clickable.
- **Beta:** Publicly reachable, but still in beta.
- **Live:** Publicly launched and presented as live.

## Required fields and conventions

- Keep each `id` unique, lowercase, and stable. Do not rename an existing ID just because the display name changes.
- Use an absolute HTTPS URL.
- Use an icon key that already exists in `ICONS` in `site-data.js`; adding a new icon requires a code change.
- Keep both English and Russian descriptions accurate and aligned.
- Only mark a product **Live** or **Beta** when that status has been confirmed.
- When retiring an entry, record the decision in Notes before removing it from the public catalogue.

## Website implementation reference

- Current runtime/build data: `site-data.js` (`SERVICES`, `SERVICE_TEXT.en`, `SERVICE_TEXT.ru`).
- Page generation: `tools/prerender.js`.
- Generated website files: `index.html` and `ru/index.html`.
- Validation: `node tools/check-data.js` and `node tools/prerender.js --check`.

**Next engineering step to make this file the literal single source of truth:** update the build tooling to read product records from this Markdown file, generate the service data consumed by the site, and validate the catalogue. Until then, keep the Markdown register and `site-data.js` in sync.
