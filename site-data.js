/*
 * site-data.js — the single source of truth for Aziz Labs.
 *
 * To add a new service: add ONE entry to SERVICES below (give it an `icon`
 * key that exists in ICONS), add its name/line to SERVICE_TEXT.en and .ru,
 * then run `node tools/prerender.js` and commit the regenerated files.
 *
 * Runs in two places (browser + Node via require), so keep it plain,
 * dependency-free, and ES5-compatible. The UMD-style export is at the bottom.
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
  accent: "#3b74f6",
  languages: ["en", "ru"],
  year: new Date().getFullYear()
};

/*
 * Each service: id, icon (key in ICONS), subdomain url, status.
 * Status is one of: "live", "beta", "soon". "soon" cards render but are not
 * clickable. Translated name + one-liner live in TEXT[lang].services[id].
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
 * The "How we work" principles. Icons key into ICONS; text is in
 * TEXT[lang].work.items[<id>]. Honest selling points — no invented numbers.
 */
var PRINCIPLES = [
  { id: "lasting", icon: "layers" },
  { id: "fast",    icon: "zap" },
  { id: "private", icon: "shield" },
  { id: "endtoend",icon: "rocket" }
];

/*
 * Inline SVG icons (24x24, currentColor, stroke-based). No external files.
 */
var ICONS = {
  code:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 7-5 5 5 5"/><path d="m16 7 5 5-5 5"/></svg>',
  book:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M18 3v18"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
  chart:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="m7 14 4-4 3 3 5-6"/></svg>',
  pen:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
  wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h13a1 1 0 0 1 1 1v3"/><path d="M3 7v10a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-3"/><path d="M21 12h-5a2 2 0 0 0 0 4h5z"/></svg>',
  person: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 2 9 5-9 5-9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/></svg>',
  zap:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 5 6v6c0 4 3 7.1 7 9 4-1.9 7-5 7-9V6z"/><path d="m9 12 2 2 4-4"/></svg>',
  rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 15c-1.2 1-2 4-2 4s3-.8 4-2"/><path d="M8.5 13.5A11 11 0 0 1 18 4c1 0 2 .1 2 .1S20 5 20 6a11 11 0 0 1-9.5 9.5z"/><path d="m8.5 13.5 2 2"/><circle cx="15" cy="9" r="1.3"/></svg>',
  telegram:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 3-20 8.5 6 2.2M22 3l-3 16-6.5-5.3M22 3 9 14.4m0 0 .3 5.1 3.2-3.9"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.2-1.5 6.2-6.7a5.2 5.2 0 0 0-1.5-3.6 4.9 4.9 0 0 0-.1-3.6s-1.1-.3-3.7 1.4a12.6 12.6 0 0 0-6.6 0C6.5 1.2 5.4 1.5 5.4 1.5a4.9 4.9 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.5 3.6c0 5.2 3.2 6.4 6.2 6.7a3.4 3.4 0 0 0-.9 2.6V22"/></svg>',
  mail:   '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="m3 7 9 6 9-6"/></svg>',
  arrowUp:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>'
};

/*
 * Copy, per language. Every key under TEXT.en must also exist under TEXT.ru
 * (CI enforces this). services.<id> and work.items.<id> need the shapes used
 * by the prerenderer.
 */
var TEXT = {
  en: {
    htmlLang: "en",
    dir: "ltr",
    title: "Aziz Labs — software studio and products",
    description: "Aziz Labs is a Moscow-based software studio and education platform. We build websites, apps and bots to order, and our own products.",
    skip: "Skip to main content",
    nav: {
      order: "Order a project",
      switchTo: "Русский",
      switchLabel: "Switch language",
      menu: { services: "Services", work: "How we work", about: "About", contact: "Contact" }
    },
    hero: {
      eyebrow: "Software studio & education platform · Moscow",
      titleA: "We build software, and ",
      titleB: "the products we wish existed.",
      subtitle: "Aziz Labs is a software studio and education platform. Here is everything we make — for clients and for ourselves — in one place.",
      explore: "Explore services",
      order: "Order a project",
      buildsLabel: "What we build",
      builds: ["Websites", "Mobile apps", "Bots", "AI tools"]
    },
    sections: {
      services: "Services",
      servicesLead: "Each product lives on its own subdomain. Live ones are open now; more are on the way.",
      work: "How we work",
      workLead: "A small team, a few principles we don't compromise on.",
      about: "About",
      contact: "Contact"
    },
    status: { live: "Live", beta: "Beta", soon: "Coming soon" },
    cardCta: "Open",
    cardSoon: "Coming soon",
    work: {
      items: {
        lasting:  { title: "Built to last", body: "We write plain, well-structured code and keep it that way, so your product stays easy to change later." },
        fast:     { title: "Fast everywhere", body: "Lightweight by default. Our sites load quickly even on slow connections and restricted networks." },
        private:  { title: "Private by design", body: "No trackers and no third-party scripts you didn't ask for. Your visitors' data stays yours." },
        endtoend: { title: "Idea to launch", body: "Design, build and deploy — handled end to end by one small team that sees it through." }
      }
    },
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
    footer: {
      tagline: "A software studio and education platform from Moscow — building products for clients and for ourselves.",
      servicesLabel: "Services",
      connectLabel: "Connect",
      rights: "All rights reserved.",
      backToTop: "Back to top"
    }
  },
  ru: {
    htmlLang: "ru",
    dir: "ltr",
    title: "Aziz Labs — студия разработки и продукты",
    description: "Aziz Labs — студия разработки и образовательная платформа из Москвы. Делаем сайты, приложения и ботов на заказ, а также собственные продукты.",
    skip: "Перейти к основному содержанию",
    nav: {
      order: "Заказать проект",
      switchTo: "English",
      switchLabel: "Сменить язык",
      menu: { services: "Сервисы", work: "Как мы работаем", about: "О нас", contact: "Контакты" }
    },
    hero: {
      eyebrow: "Студия разработки и образования · Москва",
      titleA: "Мы создаём софт и ",
      titleB: "продукты, которых нам самим не хватало.",
      subtitle: "Aziz Labs — студия разработки и образовательная платформа. Здесь всё, что мы делаем — для клиентов и для себя — в одном месте.",
      explore: "Смотреть сервисы",
      order: "Заказать проект",
      buildsLabel: "Что мы делаем",
      builds: ["Сайты", "Мобильные приложения", "Боты", "ИИ-инструменты"]
    },
    sections: {
      services: "Сервисы",
      servicesLead: "Каждый продукт живёт на своём поддомене. Работающие доступны уже сейчас, остальные — на подходе.",
      work: "Как мы работаем",
      workLead: "Небольшая команда и несколько принципов, которыми мы не поступаемся.",
      about: "О нас",
      contact: "Контакты"
    },
    status: { live: "Работает", beta: "Бета", soon: "Скоро" },
    cardCta: "Открыть",
    cardSoon: "Скоро",
    work: {
      items: {
        lasting:  { title: "Делаем надолго", body: "Пишем понятный, аккуратный код и поддерживаем его таким — продукт остаётся легко менять в будущем." },
        fast:     { title: "Быстро везде", body: "Лёгкие по умолчанию. Наши сайты открываются быстро даже на медленном соединении и в ограниченных сетях." },
        private:  { title: "Приватность в основе", body: "Никаких трекеров и сторонних скриптов, которых вы не просили. Данные ваших посетителей остаются вашими." },
        endtoend: { title: "От идеи до запуска", body: "Дизайн, разработка и деплой — всё под ключ, одной небольшой командой, которая доводит дело до конца." }
      }
    },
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
    footer: {
      tagline: "Студия разработки и образовательная платформа из Москвы — делаем продукты для клиентов и для себя.",
      servicesLabel: "Сервисы",
      connectLabel: "Связаться",
      rights: "Все права защищены.",
      backToTop: "Наверх"
    }
  }
};

/*
 * Service names and one-liners per language. Merged into TEXT[lang].services.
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

for (var _lang in SERVICE_TEXT) {
  if (Object.prototype.hasOwnProperty.call(SERVICE_TEXT, _lang)) {
    TEXT[_lang].services = SERVICE_TEXT[_lang];
  }
}

// UMD-style export: global in the browser, require() in Node.
(function (root, data) {
  if (typeof module !== "undefined" && module.exports) {
    module.exports = data;
  } else {
    root.CONFIG = data.CONFIG;
    root.SERVICES = data.SERVICES;
    root.PRINCIPLES = data.PRINCIPLES;
    root.ICONS = data.ICONS;
    root.TEXT = data.TEXT;
  }
})(typeof self !== "undefined" ? self : this, {
  CONFIG: CONFIG,
  SERVICES: SERVICES,
  PRINCIPLES: PRINCIPLES,
  ICONS: ICONS,
  TEXT: TEXT
});
