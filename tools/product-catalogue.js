#!/usr/bin/env node
/*
 * Parse the canonical product records in PRODUCTS.md.
 * Keep this parser deliberately strict: malformed or incomplete entries fail
 * the build instead of silently disappearing from the website.
 */
"use strict";

var fs = require("fs");
var path = require("path");

var FILE = path.join(__dirname, "..", "PRODUCTS.md");
var VALID_STATUS = { "Live": "live", "Beta": "beta", "Coming soon": "soon" };

function parseCatalogue(markdown) {
  var products = [];
  // Ignore fenced examples, including the copy/paste template at the end of PRODUCTS.md.
  markdown = markdown.replace(/```[\\s\\S]*?```/g, "");
  var pattern = /^### `([a-z0-9-]+)` — (.+)\r?\n([\s\S]*?)(?=^### `|^---\s*$|^##\s|$(?![\s\S]))/gm;
  var match;
  while ((match = pattern.exec(markdown)) !== null) {
    var id = match[1];
    var name = match[2].trim();
    var fields = {};
    var fieldPattern = /^- \*\*([^*]+):\*\*\s*(.*)$/gm;
    var field;
    while ((field = fieldPattern.exec(match[3])) !== null) {
      fields[field[1].trim()] = field[2].trim().replace(/^`|`$/g, "");
    }
    var status = VALID_STATUS[fields.Status];
    var required = ["Type", "URL", "Status", "Icon key", "English description", "Russian description"];
    var missing = required.filter(function (key) { return !fields[key]; });
    if (missing.length) {
      throw new Error("PRODUCTS.md: " + id + " is missing: " + missing.join(", "));
    }
    if (!status) {
      throw new Error("PRODUCTS.md: " + id + " has invalid Status '" + fields.Status + "' (use Live, Beta, or Coming soon).");
    }
    if (!/^https:\/\//.test(fields.URL)) {
      throw new Error("PRODUCTS.md: " + id + " URL must be an absolute HTTPS URL.");
    }
    products.push({
      id: id,
      name: name,
      type: fields.Type,
      icon: fields["Icon key"],
      url: fields.URL,
      status: status,
      en: fields["English description"],
      ru: fields["Russian description"]
    });
  }
  if (!products.length) {
    throw new Error("PRODUCTS.md: no product detail records found.");
  }
  var seen = {};
  products.forEach(function (product) {
    if (seen[product.id]) { throw new Error("PRODUCTS.md: duplicate product id '" + product.id + "'."); }
    seen[product.id] = true;
  });
  return products;
}

function loadCatalogue() {
  return parseCatalogue(fs.readFileSync(FILE, "utf8"));
}

module.exports = { parseCatalogue: parseCatalogue, loadCatalogue: loadCatalogue };

if (require.main === module) {
  var products = loadCatalogue();
  console.log("product-catalogue: OK (" + products.length + " records).");
}
