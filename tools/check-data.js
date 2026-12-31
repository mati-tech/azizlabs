#!/usr/bin/env node
/*
 * tools/check-data.js — data-integrity checks used by CI and locally.
 *
 *   node tools/check-data.js
 *
 * Verifies:
 *   1. Every key path present under TEXT.en exists under TEXT.ru and vice
 *      versa (so no language is missing a string).
 *   2. Every SERVICES entry has all required fields, a known icon, a known
 *      status, and name+line text in every language.
 *
 * Exits 1 on any problem, printing each one. No dependencies.
 */
"use strict";

var path = require("path");
var data = require(path.join(__dirname, "..", "site-data.js"));
var catalogue = require("./product-catalogue").loadCatalogue();
var CONFIG = data.CONFIG;
var SERVICES = catalogue.map(function (product) {
  return { id: product.id, icon: product.icon, url: product.url, status: product.status };
});
var ICONS = data.ICONS;
var TEXT = data.TEXT;
["en", "ru"].forEach(function (lang) {
  TEXT[lang].services = {};
  catalogue.forEach(function (product) {
    TEXT[lang].services[product.id] = { name: product.name, line: product[lang] };
  });
});

var errors = [];

// ---- 1. TEXT key parity across languages -----------------------------------

// Collect the set of leaf + branch key paths of an object.
function keyPaths(obj, prefix, out) {
  out = out || [];
  prefix = prefix || "";
  Object.keys(obj).forEach(function (k) {
    var p = prefix ? prefix + "." + k : k;
    var v = obj[k];
    if (v && typeof v === "object" && !Array.isArray(v)) {
      out.push(p);
      keyPaths(v, p, out);
    } else {
      out.push(p);
    }
  });
  return out;
}

var langs = CONFIG.languages;
if (!Array.isArray(langs) || langs.length < 1) {
  errors.push("CONFIG.languages must list at least one language.");
}

// Compare each language's key set against the first language as reference.
if (langs && langs.length) {
  var ref = langs[0];
  if (!TEXT[ref]) {
    errors.push("TEXT has no entry for reference language '" + ref + "'.");
  } else {
    var refKeys = keyPaths(TEXT[ref]).sort();
    langs.forEach(function (lang) {
      if (lang === ref) { return; }
      if (!TEXT[lang]) {
        errors.push("TEXT has no entry for language '" + lang + "'.");
        return;
      }
      var keys = keyPaths(TEXT[lang]).sort();
      var refSet = {}; refKeys.forEach(function (k) { refSet[k] = true; });
      var set = {}; keys.forEach(function (k) { set[k] = true; });
      refKeys.forEach(function (k) {
        if (!set[k]) { errors.push("TEXT." + lang + " is missing key: " + k + " (present in " + ref + ")"); }
      });
      keys.forEach(function (k) {
        if (!refSet[k]) { errors.push("TEXT." + lang + " has extra key: " + k + " (not in " + ref + ")"); }
      });
    });
  }
}

// ---- 2. SERVICES field completeness ----------------------------------------

var REQUIRED = ["id", "icon", "url", "status"];
var VALID_STATUS = { live: true, beta: true, soon: true };
var seenIds = {};

SERVICES.forEach(function (svc, idx) {
  var label = "SERVICES[" + idx + "]" + (svc && svc.id ? " (" + svc.id + ")" : "");
  REQUIRED.forEach(function (field) {
    if (svc[field] === undefined || svc[field] === null || svc[field] === "") {
      errors.push(label + " is missing required field '" + field + "'.");
    }
  });
  if (svc.id) {
    if (seenIds[svc.id]) { errors.push(label + " has duplicate id '" + svc.id + "'."); }
    seenIds[svc.id] = true;
  }
  if (svc.icon && !ICONS[svc.icon]) {
    errors.push(label + " references unknown icon '" + svc.icon + "'.");
  }
  if (svc.status && !VALID_STATUS[svc.status]) {
    errors.push(label + " has invalid status '" + svc.status + "' (expected live|beta|soon).");
  }
  if (svc.url && !/^https:\/\//.test(svc.url)) {
    errors.push(label + " url should be an absolute https URL.");
  }
  // name + line text in every language
  (langs || []).forEach(function (lang) {
    var t = TEXT[lang];
    var meta = t && t.services && t.services[svc.id];
    if (!meta) {
      errors.push(label + " has no text under TEXT." + lang + ".services.");
      return;
    }
    if (!meta.name) { errors.push(label + " is missing a name in '" + lang + "'."); }
    if (!meta.line) { errors.push(label + " is missing a one-line description in '" + lang + "'."); }
  });
});

// Also ensure status labels exist in every language.
(langs || []).forEach(function (lang) {
  var t = TEXT[lang];
  ["live", "beta", "soon"].forEach(function (s) {
    if (!t || !t.status || !t.status[s]) {
      errors.push("TEXT." + lang + ".status." + s + " is missing.");
    }
  });
});

// ---- report ----------------------------------------------------------------

if (errors.length) {
  console.error("check-data: found " + errors.length + " problem(s):");
  errors.forEach(function (e) { console.error("  - " + e); });
  process.exit(1);
}
console.log("check-data: OK (" + SERVICES.length + " catalogue records, " + langs.join("/") + " in sync).");
