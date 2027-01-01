# Aziz Labs — Product & Service Catalogue

> **Purpose:** The canonical, human-maintained source of truth for every product/service card on the Aziz Labs website.
>
> **Editing rule:** Add, update, launch, pause, or retire entries here. The website build and data checks read these records directly; do not maintain a parallel product list in JavaScript.

_Last reviewed: 2026-12-31_

## Product records

Each detail record below is canonical. The website renderer reads these records directly; do not add a duplicate summary table.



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
- **Repository:** https://github.com/mati-tech/mati-tech-academy


### `jobs` — Jobs

- **Type:** Product
- **URL:** https://jobs.azizlabs.tech
- **Status:** Beta
- **Icon key:** `search`
- **English description:** Job-search assistant: discover jobs, track applications.
- **Russian description:** Помощник в поиске работы: находите вакансии и ведите отклики.
- **Repository:** https://github.com/mati-tech/mati-tech-job


### `btc` — BTC Forecast

- **Type:** Product
- **URL:** https://btc.azizlabs.tech
- **Status:** Beta
- **Icon key:** `chart`
- **English description:** Bitcoin price forecasts from machine-learning models.
- **Russian description:** Прогноз цены биткоина на моделях машинного обучения.
- **Repository:** https://github.com/mati-tech/btc-forecast-app


### `behuman` — BeHuman

- **Type:** Product
- **URL:** https://behuman.azizlabs.tech
- **Status:** Coming soon
- **Icon key:** `pen`
- **English description:** Writing assistant that keeps your facts and meaning.
- **Russian description:** Помощник в письме, сохраняющий ваши факты и смысл.
- **Repository:** https://github.com/mati-tech/behuman


### `expenses` — Expense Tracker

- **Type:** Product
- **URL:** https://expenses.azizlabs.tech
- **Status:** Coming soon
- **Icon key:** `wallet`
- **English description:** Track personal spending simply.
- **Russian description:** Простой учёт личных расходов.
- **Notes:** No matching owner repository was identified during this audit; retained as an existing planned entry.


### `founder` — Mati Aziz

- **Type:** Founder profile / portfolio
- **URL:** https://mati.azizlabs.tech
- **Status:** Live
- **Icon key:** `person`
- **English description:** Founder's profile and portfolio.
- **Russian description:** Профиль и портфолио основателя.

- **Repository:** https://github.com/mati-tech/mati-tech-


### `bitcollector` — BitCollector

- **Type:** Product · Android app
- **URL:** https://github.com/mati-tech/BitCollector
- **Status:** Beta
- **Icon key:** `wallet`
- **English description:** Track cryptocurrency positions, DCA buys and sells, live prices, and profit or loss.
- **Russian description:** Отслеживайте криптопозиции, покупки и продажи по стратегии DCA, актуальные цены и прибыль или убыток.
- **Repository:** https://github.com/mati-tech/BitCollector
- **Backend repository:** https://github.com/mati-tech/BitCollectorServer
- **Notes:** Android client with a Kotlin/Ktor backend, PostgreSQL sync, MEXC market prices, position and trade history, and an APK download page. No dedicated Aziz Labs product domain was confirmed, so the repository is the current destination.

### `trading-journal` — Trading Journal

- **Type:** Product · Trading journal
- **URL:** https://github.com/mati-tech/bitgeeks_journal
- **Status:** Coming soon
- **Icon key:** `chart`
- **English description:** A trading journal for recording trades, reviewing performance, and generating AI-assisted insights.
- **Russian description:** Дневник трейдера для учёта сделок, анализа результатов и получения аналитики с помощью ИИ.
- **Repository:** https://github.com/mati-tech/bitgeeks_journal
- **Notes:** The repository describes a phase-one backend with authentication, trade management, screenshot uploads, analytics, and AI insights. A Flutter client is planned for phase two; no public production app URL was confirmed.


### `quicksell` — QuickSell Bot

- **Type:** Product · Telegram business bot
- **URL:** https://github.com/mati-tech/bot_cadovad
- **Status:** Coming soon
- **Icon key:** `wallet`
- **English description:** Manage shop inventory, sales, customer debts, subscriptions, and business reports through Telegram.
- **Russian description:** Управляйте складом, продажами, долгами покупателей, подписками и отчётами магазина через Telegram.
- **Repository:** https://github.com/mati-tech/bot_cadovad
- **Notes:** The repository describes a multi-shop inventory and sales-management bot with product tracking, installment payments, debt management, reporting, and subscription plans. No public production bot link was confirmed.

### `crypto-alerts` — Crypto Alert Bot

- **Type:** Product · Telegram bot
- **URL:** https://github.com/mati-tech/alert_bot
- **Status:** Coming soon
- **Icon key:** `chart`
- **English description:** Set cryptocurrency price targets and receive Telegram alerts when the market reaches them.
- **Russian description:** Устанавливайте целевые цены криптовалют и получайте уведомления в Telegram при их достижении.
- **Repository:** https://github.com/mati-tech/alert_bot
- **Notes:** The repository describes MEXC price monitoring, automatic above/below alert direction, PostgreSQL persistence, and Telegram notifications. No public bot username or production URL was confirmed.

### `freelance` — Freelance Marketplace

- **Type:** Product · Marketplace
- **URL:** https://github.com/mati-tech/freelance
- **Status:** Coming soon
- **Icon key:** `search`
- **English description:** A freelance marketplace for discovering professionals, posting projects, submitting proposals, and managing contracts.
- **Russian description:** Фриланс-маркетплейс для поиска специалистов, публикации проектов, откликов и управления контрактами.
- **Repository:** https://github.com/mati-tech/freelance
- **Notes:** The repository documents a Next.js frontend, Hono API, Neon/PostgreSQL, authentication, professional profiles, job posts, proposals, contracts, reviews, and moderation. Payment settlement is not enabled and no production URL was confirmed.


### `lingura` — Lingura

- **Type:** Product · Language learning platform
- **URL:** https://github.com/mati-tech/lingura
- **Status:** Coming soon
- **Icon key:** `book`
- **English description:** Learn German step by step with structured lessons, interactive exercises and a CEFR-guided learning path.
- **Russian description:** Изучайте немецкий шаг за шагом: структурированные уроки, интерактивные упражнения и программа, ориентированная на уровни CEFR.
- **Repository:** https://github.com/mati-tech/lingura
- **Notes:** Initial course: Standard German (Germany), taught through English, from an internal absolute-beginner bridge (A0/pre-A1) through C2. Twelve drafted A0 lessons currently have playable interactive routes. Accounts, saved learner progress, audio/listening and reviewed A1–C2 lesson content remain in development.

### `narova` — Narova

- **Type:** Product · AI video creation platform
- **URL:** https://github.com/mati-tech/narova
- **Status:** Coming soon
- **Icon key:** `code`
- **English description:** Turn ideas, stories and scripts into short videos with AI-assisted scenes, narration, music and subtitles.
- **Russian description:** Превращайте идеи, истории и сценарии в короткие видео с помощью ИИ: сцены, озвучка, музыка и субтитры.
- **Repository:** https://github.com/mati-tech/narova
- **Notes:** Planned as an AI-powered creative studio with a video workflow, project management and replaceable generation providers. The initial generation target is up to 30 seconds per video with a $0 generation budget; free-provider availability and quality constraints are being evaluated. Do not present generation as generally available until the workflow is implemented and verified.

### `testora` — Testora

- **Type:** Product · TOEFL preparation platform
- **URL:** https://github.com/mati-tech/Testora
- **Status:** Coming soon
- **Icon key:** `book`
- **English description:** Prepare for the TOEFL with guided Reading, Listening, Writing and Speaking lessons, interactive practice, learner progress tracking, and a planned series of ten mock exams.
- **Russian description:** Готовьтесь к TOEFL с помощью пошаговых уроков по Reading, Listening, Writing и Speaking, интерактивных заданий, отслеживания прогресса и запланированной серии из десяти пробных экзаменов.
- **Repository:** https://github.com/mati-tech/Testora
- **Notes:** In development. The current scope includes learner accounts, guided starter lessons, saved quick-check practice and lesson progress. The ten-exam series and estimated scoring experience are planned; this is not an official ETS product and does not provide official TOEFL scores.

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

- Canonical product records: this file (`PRODUCTS.md`).
- Markdown parser: `tools/product-catalogue.js`.
- Shared non-product configuration, icons, and site copy: `site-data.js`.
- Page generation: `tools/prerender.js`.
- Generated website files: `index.html` and `ru/index.html`.
- Validation: `node tools/product-catalogue.js`, `node tools/check-data.js`, and `node tools/prerender.js --check`.

**Source-of-truth rule:** product data is read from this Markdown file at build and validation time. `site-data.js` intentionally contains no duplicate product records.
