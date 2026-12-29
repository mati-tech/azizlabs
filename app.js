/* Aziz Labs — app.js
 * Progressive enhancement only. The page is fully prerendered and works with
 * JavaScript disabled; nothing here is required to read or use the site.
 *
 * What it does:
 *   1. Remembers the language the visitor chooses (via the header switch) and,
 *      on a later visit to the "other" language's page, offers their saved
 *      choice by redirecting once. Guarded against loops and against overriding
 *      a deliberate switch.
 *   2. Sets the footer year from the client clock as a fallback (the prerendered
 *      value is already correct at build time).
 *
 * CSP note: this file is loaded as an external script with `defer`; it contains
 * no inline handlers, so the strict 'self' Content-Security-Policy is satisfied.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "azizlabs:lang";
  var html = document.documentElement;
  var currentLang = (html.getAttribute("lang") || "en").slice(0, 2);

  function store(value) {
    try { localStorage.setItem(STORAGE_KEY, value); } catch (e) { /* ignore */ }
  }
  function read() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  // 1a. Record the choice when the visitor clicks the language switch.
  var sw = document.querySelector("[data-lang-switch]");
  if (sw) {
    sw.addEventListener("click", function () {
      var to = sw.getAttribute("data-lang-to");
      if (to) { store(to); }
      // Mark that this navigation is a deliberate switch, so the destination
      // page does not immediately bounce the visitor back.
      try { sessionStorage.setItem("azizlabs:switched", "1"); } catch (e) { /* ignore */ }
    });
  }

  // 1b. On load, honour a previously saved preference — once, and never when
  //     the visitor just clicked switch.
  (function maybeRedirect() {
    var saved = read();
    if (!saved || saved === currentLang) { return; }

    var justSwitched = false;
    try {
      justSwitched = sessionStorage.getItem("azizlabs:switched") === "1";
      sessionStorage.removeItem("azizlabs:switched");
    } catch (e) { /* ignore */ }
    if (justSwitched) { return; }

    // Compute the path for the saved language and go there if different.
    var path = window.location.pathname;
    var target = null;
    if (saved === "ru" && !/^\/ru(\/|$)/.test(path)) {
      target = "/ru/";
    } else if (saved === "en" && /^\/ru(\/|$)/.test(path)) {
      target = "/";
    }
    if (target && target !== path) {
      window.location.replace(target + window.location.hash);
    }
  })();

  // 2. Footer year fallback.
  var y = document.querySelector("[data-year]");
  if (y) { y.textContent = String(new Date().getFullYear()); }
})();
