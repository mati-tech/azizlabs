#!/usr/bin/env node
/*
 * tools/prerender.js — generate the static pages from the template + data.
 *
 *   node tools/prerender.js          Write index.html, ru/index.html,
 *                                    sitemap.xml and robots.txt.
 *   node tools/prerender.js --check  Verify the committed files match what
 *                                    would be generated; exit 1 if stale.
 *
 * No dependencies. Node only. Generated files are committed so GitHub Pages
 * serves them directly with no build step.
 */
"use strict";

var fs = require("fs");
var path = require("path");

var ROOT = path.resolve(__dirname, "..");
var data = require(path.join(ROOT, "site-data.js"));
var catalogue = require(path.join(ROOT, "tools", "product-catalogue.js")).loadCatalogue();
var CONFIG = data.CONFIG;
var SERVICES = catalogue.map(function (product) {
  return { id: product.id, icon: product.icon, url: product.url, status: product.status };
});
var PRINCIPLES = data.PRINCIPLES;
var ICONS = data.ICONS;
var TEXT = data.TEXT;
["en", "ru"].forEach(function (lang) {
  TEXT[lang].services = {};
  catalogue.forEach(function (product) {
    TEXT[lang].services[product.id] = { name: product.name, line: product[lang] };
  });
});

var CHECK = process.argv.indexOf("--check") !== -1;

// ---- helpers ---------------------------------------------------------------

function read(rel) { return fs.readFileSync(path.join(ROOT, rel), "utf8"); }

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function fill(template, map) {
  return template.replace(/\{\{(\w+)\}\}/g, function (m, key) {
    if (!Object.prototype.hasOwnProperty.call(map, key)) {
      throw new Error("prerender: no value for placeholder {{" + key + "}}");
    }
    return map[key];
  });
}

function icon(name) {
  var i = ICONS[name];
  if (!i) { throw new Error("prerender: missing icon '" + name + "'"); }
  return i;
}

var STATUS_CLASS = { live: "badge-live", beta: "badge-beta", soon: "badge-soon" };

// ---- service cards ---------------------------------------------------------

function renderCard(svc, lang, idx) {
  var t = TEXT[lang];
  var meta = t.services[svc.id];
  if (!meta) { throw new Error("prerender: missing service text for '" + svc.id + "' (" + lang + ")"); }
  var badgeClass = STATUS_CLASS[svc.status];
  if (!badgeClass) { throw new Error("prerender: unknown status '" + svc.status + "' for '" + svc.id + "'"); }

  var name = esc(meta.name);
  var line = esc(meta.line);
  var clickable = svc.status !== "soon";
  var cta = clickable ? esc(t.cardCta) : esc(t.cardSoon);
  // stagger is handled in CSS via nth-child; data-reveal triggers the animation

  var top =
    '        <div class="card-top">\n' +
    '          <span class="card-icon">' + icon(svc.icon) + '</span>\n' +
    '          <span class="badge ' + badgeClass + '">' + esc(t.status[svc.status]) + '</span>\n' +
    '        </div>\n';
  var body =
    '        <h3 class="card-title">' + name + '</h3>\n' +
    '        <p class="card-desc">' + line + '</p>\n' +
    '        <span class="card-cta">' + cta + (clickable ? ' <span class="card-arrow" aria-hidden="true">\u2192</span>' : '') + '</span>\n';

  if (clickable) {
    return (
      '      <a class="card" href="' + esc(svc.url) + '" rel="noopener" aria-label="' + name + '" data-reveal>\n' +
      top + body +
      '      </a>'
    );
  }
  return (
    '      <div class="card card-soon" aria-label="' + name + ' \u2014 ' + esc(t.status[svc.status]) + '" data-reveal>\n' +
    top + body +
    '      </div>'
  );
}

function renderGrid(lang) {
  return SERVICES.map(function (s, i) { return renderCard(s, lang, i); }).join("\n");
}

// ---- "how we work" items ---------------------------------------------------

function renderWork(lang) {
  var t = TEXT[lang];
  return PRINCIPLES.map(function (p) {
    var meta = t.work.items[p.id];
    if (!meta) { throw new Error("prerender: missing work text for '" + p.id + "' (" + lang + ")"); }
    return (
      '      <div class="work-card" data-reveal>\n' +
      '        <span class="work-icon" aria-hidden="true">' + icon(p.icon) + '</span>\n' +
      '        <h3 class="work-title">' + esc(meta.title) + '</h3>\n' +
      '        <p class="work-body">' + esc(meta.body) + '</p>\n' +
      '      </div>'
    );
  }).join("\n");
}

// ---- hero build chips ------------------------------------------------------

function renderBuilds(lang) {
  var list = TEXT[lang].hero.builds || [];
  return list.map(function (b) {
    return '            <li class="build-chip">' + esc(b) + '</li>';
  }).join("\n");
}

// ---- header nav ------------------------------------------------------------

function renderNavMenu(lang) {
  var m = TEXT[lang].nav.menu;
  var items = [
    { href: "#services", label: m.services },
    { href: "#work", label: m.work },
    { href: "#about", label: m.about },
    { href: "#contact", label: m.contact }
  ];
  return items.map(function (it) {
    return '        <a class="nav-link" href="' + it.href + '">' + esc(it.label) + '</a>';
  }).join("\n");
}

// ---- footer links + connect ------------------------------------------------

function renderFooterLinks(lang) {
  var t = TEXT[lang];
  return SERVICES.map(function (s) {
    var name = esc(t.services[s.id].name);
    if (s.status === "soon") {
      return '          <li><span class="footer-muted">' + name + '</span></li>';
    }
    return '          <li><a href="' + esc(s.url) + '" rel="noopener">' + name + '</a></li>';
  }).join("\n");
}

function renderFooterConnect(lang) {
  var t = TEXT[lang];
  var rows = [
    '          <li><a href="' + esc(CONFIG.telegram) + '" rel="noopener">' + esc(t.contact.telegram) + '</a></li>',
    '          <li><a href="' + esc(CONFIG.github) + '" rel="noopener">' + esc(t.contact.github) + '</a></li>'
  ];
  if (CONFIG.email) {
    rows.push('          <li><a href="mailto:' + esc(CONFIG.email) + '">' + esc(t.contact.email) + '</a></li>');
  }
  return rows.join("\n");
}

function renderEmailItem(lang) {
  if (!CONFIG.email) { return ""; }
  var t = TEXT[lang];
  return (
    '          <li>\n' +
    '            <a class="contact-item" href="mailto:' + esc(CONFIG.email) + '">\n' +
    '              <span class="card-icon" aria-hidden="true">' + icon("mail") + '</span>\n' +
    '              <span class="contact-text"><span class="contact-label">' + esc(t.contact.email) + '</span><span class="contact-value">' + esc(CONFIG.email) + '</span></span>\n' +
    '            </a>\n' +
    '          </li>'
  );
}

function jsonLd() {
  var obj = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": CONFIG.brand,
    "url": CONFIG.url + "/",
    "logo": CONFIG.url + "/og.png",
    "sameAs": [CONFIG.telegram, CONFIG.github]
  };
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}

// ---- render a full page ----------------------------------------------------

function renderPage(lang, template) {
  var t = TEXT[lang];
  var isRu = lang === "ru";
  var canonical = isRu ? CONFIG.url + "/ru/" : CONFIG.url + "/";
  var otherLang = isRu ? "en" : "ru";

  var map = {
    htmlLang: esc(t.htmlLang),
    dir: esc(t.dir),
    title: esc(t.title),
    description: esc(t.description),
    canonical: esc(canonical),
    url: esc(CONFIG.url),
    brand: esc(CONFIG.brand),
    ogLocale: isRu ? "ru_RU" : "en_US",
    jsonld: jsonLd(),
    skip: esc(t.skip),
    homeHref: isRu ? "/ru/" : "/",
    navAria: esc(t.brand || CONFIG.brand),
    navMenu: renderNavMenu(lang),
    switchHref: isRu ? "/" : "/ru/",
    otherLang: otherLang,
    switchTo: esc(t.nav.switchTo),
    switchLabel: esc(t.nav.switchLabel),
    studioUrl: esc(CONFIG.studioUrl),
    navOrder: esc(t.nav.order),

    heroEyebrow: esc(t.hero.eyebrow),
    heroTitleA: esc(t.hero.titleA),
    heroTitleB: esc(t.hero.titleB),
    heroSubtitle: esc(t.hero.subtitle),
    heroExplore: esc(t.hero.explore),
    heroOrder: esc(t.hero.order),
    heroBuildsLabel: esc(t.hero.buildsLabel),
    heroBuilds: renderBuilds(lang),

    sectionServices: esc(t.sections.services),
    servicesLead: esc(t.sections.servicesLead),
    servicesGrid: renderGrid(lang),

    sectionWork: esc(t.sections.work),
    workLead: esc(t.sections.workLead),
    workItems: renderWork(lang),

    sectionAbout: esc(t.sections.about),
    aboutP1: esc(t.about.p1),
    aboutP2: esc(t.about.p2),
    aboutP3: esc(t.about.p3),
    aboutP4: esc(t.about.p4),

    sectionContact: esc(t.sections.contact),
    contactIntro: esc(t.contact.intro),
    contactTelegram: esc(t.contact.telegram),
    contactGithub: esc(t.contact.github),
    telegram: esc(CONFIG.telegram),
    telegramHandle: esc(CONFIG.telegramHandle),
    github: esc(CONFIG.github),
    githubHandle: esc(CONFIG.githubHandle),
    iconTelegram: icon("telegram"),
    iconGithub: icon("github"),
    emailItem: renderEmailItem(lang),

    footerTagline: esc(t.footer.tagline),
    footerServicesLabel: esc(t.footer.servicesLabel),
    footerLinks: renderFooterLinks(lang),
    footerConnectLabel: esc(t.footer.connectLabel),
    footerConnect: renderFooterConnect(lang),
    footerRights: esc(t.footer.rights),
    backToTop: esc(t.footer.backToTop),
    iconArrowUp: icon("arrowUp"),
    year: String(CONFIG.year)
  };

  return fill(template, map);
}

function renderSitemap() {
  var urls = [CONFIG.url + "/", CONFIG.url + "/ru/"];
  var body = urls.map(function (u) {
    return (
      "  <url>\n" +
      "    <loc>" + u + "</loc>\n" +
      '    <xhtml:link rel="alternate" hreflang="en" href="' + CONFIG.url + '/"/>\n' +
      '    <xhtml:link rel="alternate" hreflang="ru" href="' + CONFIG.url + '/ru/"/>\n' +
      '    <xhtml:link rel="alternate" hreflang="x-default" href="' + CONFIG.url + '/"/>\n' +
      "  </url>"
    );
  }).join("\n");
  return (
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    body + "\n</urlset>\n"
  );
}

function renderRobots() {
  return "User-agent: *\nAllow: /\n\nSitemap: " + CONFIG.url + "/sitemap.xml\n";
}

// ---- outputs ---------------------------------------------------------------

var template = read("src/template.html");

var outputs = [
  { file: "index.html",    content: renderPage("en", template) },
  { file: "ru/index.html", content: renderPage("ru", template) },
  { file: "sitemap.xml",   content: renderSitemap() },
  { file: "robots.txt",    content: renderRobots() }
];

if (CHECK) {
  var stale = [];
  outputs.forEach(function (o) {
    var p = path.join(ROOT, o.file);
    var existing = fs.existsSync(p) ? fs.readFileSync(p, "utf8") : null;
    if (existing !== o.content) {
      stale.push(o.file);
      var a = (existing || "").split("\n");
      var b = o.content.split("\n");
      for (var d = 0; d < Math.max(a.length, b.length); d++) {
        if (a[d] !== b[d]) {
          console.error("DEBUG first diff " + o.file + " line " + (d + 1));
          console.error("ACTUAL:   " + String(a[d]).slice(0, 500));
          console.error("EXPECTED: " + String(b[d]).slice(0, 500));
          break;
        }
      }
    }
  });
  if (stale.length) {
    console.error("prerender --check: these generated files are out of date:");
    stale.forEach(function (f) { console.error("  - " + f); });
    console.error("Run `node tools/prerender.js` and commit the result.");
    process.exit(1);
  }
  console.log("prerender --check: all generated files are up to date.");
  process.exit(0);
}

outputs.forEach(function (o) {
  var p = path.join(ROOT, o.file);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, o.content);
  console.log("wrote " + o.file + " (" + Buffer.byteLength(o.content) + " bytes)");
});
console.log("prerender: done.");
