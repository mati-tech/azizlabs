/*
 * site-data.js — the single source of truth for Aziz Labs.
 *
 * To add a new service: add ONE entry to SERVICES below (give it an `icon`
 * key that exists in ICONS), then run `node tools/prerender.js` and commit
 * the regenerated files.
 *
 * This file runs in two places:
 *   - the browser (loaded by index.html / ru/index.html for the language switch)
 *   - Node (required by tools/prerender.js to generate the pages)
 * so it must stay plain, dependency-free, and use the UMD-style export at the
 * bottom. Do not add imports.
 */

var CONFIG = {
  brand: "Aziz Labs",
  domain: "azizlabs.tech",
  url: "https://azizlabs.tech",
  email: "", // stays hidden while empty
  telegram: "https://t.me/mati_tech_official",
  telegramHandle: "@mati_tech_official",
  github: "https://github.com/mati-tech",
  githubHandle: "mati-tech",
  studioUrl: "https://studio.azizlabs.tech",
  accent: "#2f6df6",
  languages: ["en", "ru"],
  year: new Date().getFullYear()
};

/*
 * Each service: id, icon (key in ICONS), subdomain url, status.
 * Status is one of: "live", "beta", "soon".
 * Names and one-line descriptions are read from TEXT[lang].services[id]
 * so they are translatable. "soon" cards render but are not clickable.
 */
var SERVICES = [
  { id: "studio",   icon: "code",    url: "https://studio.azizlabs.tech",   status: "live" },
  { id: "academy",  icon: "book",    url: "https://academy.azizlabs.tech",  status: "live" },
  { id: "jobs",     icon: "search",  url: "https://jobs.azizlabs.tech",     status: "beta" },
  { id: "btc",      icon: "chart",   url: "https://btc.azizlabs.tech",      status: "beta" },
  { id: "behuman",  icon: "pen",     url: "https://behuman.azizlabs.tech",  status: "soon" },
  { id: "expenses", icon: "wallet",  url: "https://expenses.azizlabs.tech", status: "soon" },
  { id: "founder",  icon: "person",  url: "https://mati.azizlabs.tech",     status: "live" }
];

/*
 * Inline SVG icons (24x24, currentColor, stroke-based). No external files.
 * Keep each a single string; the renderer drops it straight into the card.
 */
var ICONS = {
  code:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 7-5 5 5 5"/><path d="m16 7 5 5-5 5"/></svg>',
  book:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M18 3v18"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
  chart:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="m7 14 4-4 3 3 5-6"/></svg>',
  pen:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h13a1 1 0 0 1 1 1v3"/><path d="M3 7v10a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-3"/><path d="M21 12h-5a2 2 0 0 0 0 4h5z"/></svg>',
  person: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>'
};

/*
 * Copy, per language. Everything the pages display lives here.
 * Every key present under TEXT.en must also be present under TEXT.ru
 * (the CI checks enforce this). services.<id> needs { name, line }.
 */
var TEXT = {
  en: {
    htmlLang: "en",
    dir: "ltr",
    title: "Aziz Labs — software studio and products",
    description: "Aziz Labs is a Moscow-based software studio and education platform. We build websites, apps and bots to order, and our own products.",
    skip: "Skip to main content",
    nav: { order: "Order a project", switchTo: "Русский", switchLabel: "Switch language" },
    hero: {
      title: "We build software, and the products we wish existed.",
      subtitle: "Aziz Labs is a software studio and education platform. Here is everything we make, in one place.",
      explore: "Explore services",
      order: "Order a project"
    },
    sections: { services: "Services", about: "About", contact: "Contact" },
    status: { live: "Live", beta: "Beta", soon: "Coming soon" },
    cardCta: "Open",
    cardSoon: "Coming soon",
    about: {
      p1: "Aziz Labs is a small software studio and education platform based in Moscow.",
      p2: "We build websites, mobile apps and bots for clients, and we build our own products alongside them.",
      p3: "Everything here is made by the same team, with care for how it works and how it lasts.",
      p4: "If you have an idea, we can help you ship it."
    },
    contact: {
      intro: "The fastest way to reach us is Telegram. Our code is open on GitHub.",
      telegram: "Telegram",
      github: "GitHub",
      email: "Email"
    },
    footer: { rights: "All rights reserved.", servicesLabel: "Services" }
  },
  ru: {
    htmlLang: "ru",
    dir: "ltr",
    title: "Aziz Labs — студия разработки и продукты",
    description: "Aziz Labs — студия разработки и образовательная платформа из Москвы. Делаем сайты, приложения и ботов на заказ, а также собственные продукты.",
    skip: "Перейти к основному содержанию",
    nav: { order: "Заказать проект", switchTo: "English", switchLabel: "Сменить язык" },
    hero: {
      title: "Мы создаём софт и продукты, которых нам самим не хватало.",
      subtitle: "Aziz Labs — студия разработки и образовательная платформа. Здесь всё, что мы делаем, в одном месте.",
      explore: "Смотреть сервисы",
      order: "Заказать проект"
    },
    sections: { services: "Сервисы", about: "О нас", contact: "Контакты" },
    status: { live: "Работает", beta: "Бета", soon: "Скоро" },
    cardCta: "Открыть",
    cardSoon: "Скоро",
    about: {
      p1: "Aziz Labs — небольшая студия разработки и образовательная платформа из Москвы.",
      p2: "Мы делаем сайты, мобильные приложения и ботов для клиентов и параллельно развиваем собственные продукты.",
      p3: "Всё здесь делает одна команда, с вниманием к тому, как это работает и как долго служит.",
      p4: "Если у вас есть идея — поможем довести её до запуска."
    },
    contact: {
      intro: "Быстрее всего связаться с нами в Telegram. Наш код открыт на GitHub.",
      telegram: "Telegram",
      github: "GitHub",
      email: "Почта"
    },
    footer: { rights: "Все права защищены.", servicesLabel: "Сервисы" }
  }
};

/*
 * Service names and one-liners per language. Kept separate from TEXT above
 * only for readability; merged into TEXT[lang].services at load time.
 */
var SERVICE_TEXT = {
  en: {
    studio:   { name: "Studio",          line: "Custom software: websites, apps and bots, built to order." },
    academy:  { name: "Academy",         line: "Learn the tech industry from scratch, with courses and practice." },
    jobs:     { name: "Jobs",            line: "Job-search assistant: discover jobs, track applications." },
    btc:      { name: "BTC Forecast",    line: "Bitcoin price forecasts from machine-learning models." },
    behuman:  { name: "BeHuman",         line: "Writing assistant that keeps your facts and meaning." },
    expenses: { name: "Expense Tracker", line: "Track personal spending simply." },
    founder:  { name: "Mati Aziz",       line: "Founder's profile and portfolio." }
  },
  ru: {
    studio:   { name: "Studio",          line: "Софт на заказ: сайты, приложения и боты." },
    academy:  { name: "Academy",         line: "Освойте ИТ с нуля — курсы и практика." },
    jobs:     { name: "Jobs",            line: "Помощник в поиске работы: находите вакансии и ведите отклики." },
    btc:      { name: "BTC Forecast",    line: "Прогноз цены биткоина на моделях машинного обучения." },
    behuman:  { name: "BeHuman",         line: "Помощник в письме, сохраняющий ваши факты и смысл." },
    expenses: { name: "Expense Tracker", line: "Простой учёт личных расходов." },
    founder:  { name: "Mati Aziz",       line: "Профиль и портфолио основателя." }
  }
};

// Merge SERVICE_TEXT into TEXT[lang].services for a single lookup shape.
for (var _lang in SERVICE_TEXT) {
  if (Object.prototype.hasOwnProperty.call(SERVICE_TEXT, _lang)) {
    TEXT[_lang].services = SERVICE_TEXT[_lang];
  }
}

// UMD-style export: works as a global in the browser and via require() in Node.
(function (root, data) {
  if (typeof module !== "undefined" && module.exports) {
    module.exports = data;
  } else {
    root.CONFIG = data.CONFIG;
    root.SERVICES = data.SERVICES;
    root.ICONS = data.ICONS;
    root.TEXT = data.TEXT;
  }
})(typeof self !== "undefined" ? self : this, {
  CONFIG: CONFIG,
  SERVICES: SERVICES,
  ICONS: ICONS,
  TEXT: TEXT
});
