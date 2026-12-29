#!/usr/bin/env node
/*
 * tools/prerender.js — generate the static pages from the template + data.
 *
 * Usage:
 *   node tools/prerender.js          Write index.html, ru/index.html,
 *                                    sitemap.xml and robots.txt.
 *   node tools/prerender.js --check  Verify the committed files match what
 *                                    would be generated; exit 1 if stale.
 *
 * No dependencies. Node only. The generated files are committed so GitHub
 * Pages serves them directly with no build step.
 */
"use strict";

var fs = require("fs");
var path = require("path");

var ROOT = path.resolve(__dirname, "..");
var data = require(path.join(ROOT, "site-data.js"));
var CONFIG = data.CONFIG;
var SERVICES = data.SERVICES;
var ICONS = data.ICONS;
var TEXT = data.TEXT;

var CHECK = process.argv.indexOf("--check") !== -1;

// ---- helpers ---------------------------------------------------------------

function read(rel) {
  return fs.readFileSync(path.join(ROOT, rel), "utf8");
}

// HTML-escape for text that goes into element content or double-quoted attrs.
function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Replace {{key}} placeholders from a flat map. Unknown placeholders throw,
// so a missing value is caught at build time rather than shipped blank.
function fill(template, map) {
  return template.replace(/\{\{(\w+)\}\}/g, function (m, key) {
    if (!Object.prototype.hasOwnProperty.call(map, key)) {
      throw new Error("prerender: no value for placeholder {{" + key + "}}");
    }
    return map[key];
  });
}

var STATUS_CLASS = { live: "badge-live", beta: "badge-beta", soon: "badge-soon" };

// ---- render one service card ----------------------------------------------

function renderCard(svc, lang) {
  var t = TEXT[lang];
  var meta = t.services[svc.id];
  if (!meta) { throw new Error("prerender: missing service text for '" + svc.id + "' (" + lang + ")"); }
  var icon = ICONS[svc.icon];
  if (!icon) { throw new Error("prerender: missing icon '" + svc.icon + "' for service '" + svc.id + "'"); }

  var badgeClass = STATUS_CLASS[svc.status];
  if (!badgeClass) { throw new Error("prerender: unknown status '" + svc.status + "' for service '" + svc.id + "'"); }
  var badgeText = t.status[svc.status];

  var name = esc(meta.name);
  var line = esc(meta.line);
  var clickable = svc.status !== "soon";
  var cta = clickable ? esc(t.cardCta) : esc(t.cardSoon);

  var top =
    '        <div class="card-top">\n' +
    '          <span class="card-icon">' + icon + '</span>\n' +
    '          <span class="badge ' + badgeClass + '">' + esc(badgeText) + '</span>\n' +
    '        </div>\n';
  var body =
    '        <h3>' + name + '</h3>\n' +
    '        <p>' + line + '</p>\n' +
    '        <span class="card-cta">' + cta + (clickable ? ' \u2192' : '') + '</span>\n';

  if (clickable) {
    return (
      '      <a class="card" href="' + esc(svc.url) + '" rel="noopener" aria-label="' + name + '">\n' +
      top + body +
      '      </a>'
    );
  }
  return (
    '      <div class="card card-soon" aria-label="' + name + ' \u2014 ' + esc(badgeText) + '">\n' +
    top + body +
    '      </div>'
  );
}

function renderGrid(lang) {
  return SERVICES.map(function (s) { return renderCard(s, lang); }).join("\n");
}

function renderFooterLinks(lang) {
  var t = TEXT[lang];
  return SERVICES.map(function (s) {
    var name = esc(t.services[s.id].name);
    if (s.status === "soon") {
      return '          <li><span>' + name + '</span></li>';
    }
    return '          <li><a href="' + esc(s.url) + '" rel="noopener">' + name + '</a></li>';
  }).join("\n");
}

function renderEmailItem(lang) {
  if (!CONFIG.email) { return ""; } // hidden while empty
  var t = TEXT[lang];
  return (
    '          <li>\n' +
    '            <a class="contact-item" href="mailto:' + esc(CONFIG.email) + '">\n' +
    '              <span class="card-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="m3 7 9 6 9-6"/></svg></span>\n' +
    '              <span><span class="contact-label">' + esc(t.contact.email) + '</span><br><span class="contact-value">' + esc(CONFIG.email) + '</span></span>\n' +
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
  // Compact JSON; '<' escaped to keep it safe inside <script>.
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
    switchHref: isRu ? "/" : "/ru/",
    otherLang: otherLang,
    switchTo: esc(t.nav.switchTo),
    switchLabel: esc(t.nav.switchLabel),
    studioUrl: esc(CONFIG.studioUrl),
    navOrder: esc(t.nav.order),
    heroTitle: esc(t.hero.title),
    heroSubtitle: esc(t.hero.subtitle),
    heroExplore: esc(t.hero.explore),
    heroOrder: esc(t.hero.order),
    sectionServices: esc(t.sections.services),
    sectionAbout: esc(t.sections.about),
    sectionContact: esc(t.sections.contact),
    servicesGrid: renderGrid(lang),
    aboutP1: esc(t.about.p1),
    aboutP2: esc(t.about.p2),
    aboutP3: esc(t.about.p3),
    aboutP4: esc(t.about.p4),
    contactIntro: esc(t.contact.intro),
    contactTelegram: esc(t.contact.telegram),
    contactGithub: esc(t.contact.github),
    telegram: esc(CONFIG.telegram),
    telegramHandle: esc(CONFIG.telegramHandle),
    github: esc(CONFIG.github),
    githubHandle: esc(CONFIG.githubHandle),
    emailItem: renderEmailItem(lang),
    footerLinks: renderFooterLinks(lang),
    footerServicesLabel: esc(t.footer.servicesLabel),
    footerRights: esc(t.footer.rights),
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
    body + "\n" +
    "</urlset>\n"
  );
}

function renderRobots() {
  return (
    "User-agent: *\n" +
    "Allow: /\n\n" +
    "Sitemap: " + CONFIG.url + "/sitemap.xml\n"
  );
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
    if (existing !== o.content) { stale.push(o.file); }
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
