/* Aziz Labs — app.js
 * Progressive enhancement only. The page is fully prerendered and works with
 * JavaScript disabled; nothing here is required to read or use the site.
 *
 *   1. Marks <html> with `js` so reveal/entrance styles can apply (and so the
 *      no-JS page stays fully visible).
 *   2. Reveals sections on scroll via IntersectionObserver (staggered in CSS).
 *   3. Adds a `scrolled` state to the sticky header.
 *   4. Highlights the current section in the header nav.
 *   5. Remembers the visitor's language choice and honours it on return.
 *   6. Footer year fallback.
 *
 * All styling lives in styles.css; this file sets only classes/attributes
 * (no inline <style>), so the strict `Content-Security-Policy: 'self'` holds.
 */
(function () {
  "use strict";

  var html = document.documentElement;
  html.classList.add("js");

  var prefersReduced = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- 2. Scroll reveal ----------------------------------------------------
  (function reveal() {
    var items = document.querySelectorAll("[data-reveal]");
    if (!items.length) { return; }
    if (prefersReduced || !("IntersectionObserver" in window)) {
      for (var i = 0; i < items.length; i++) { items[i].classList.add("is-visible"); }
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  })();

  // ---- 3. Header scrolled state -------------------------------------------
  (function headerState() {
    var header = document.querySelector("[data-header]");
    if (!header) { return; }
    var ticking = false;
    function update() { header.classList.toggle("scrolled", window.scrollY > 8); ticking = false; }
    window.addEventListener("scroll", function () {
      if (!ticking) { window.requestAnimationFrame(update); ticking = true; }
    }, { passive: true });
    update();
  })();

  // ---- 4. Active nav link --------------------------------------------------
  (function activeNav() {
    var links = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
    if (!links.length || !("IntersectionObserver" in window)) { return; }
    var map = {};
    var sections = [];
    links.forEach(function (a) {
      var id = (a.getAttribute("href") || "").replace(/^#/, "");
      var sec = id && document.getElementById(id);
      if (sec) { map[id] = a; sections.push(sec); }
    });
    if (!sections.length) { return; }
    var current = null;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          if (current) { current.removeAttribute("aria-current"); }
          current = map[e.target.id];
          if (current) { current.setAttribute("aria-current", "true"); }
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(function (s) { io.observe(s); });
  })();

  // ---- 5. Language memory --------------------------------------------------
  (function language() {
    var KEY = "azizlabs:lang";
    var currentLang = (html.getAttribute("lang") || "en").slice(0, 2);
    function store(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
    function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }

    var sw = document.querySelector("[data-lang-switch]");
    if (sw) {
      sw.addEventListener("click", function () {
        var to = sw.getAttribute("data-lang-to");
        if (to) { store(to); }
        try { sessionStorage.setItem("azizlabs:switched", "1"); } catch (e) {}
      });
    }

    var saved = read();
    if (!saved || saved === currentLang) { return; }
    var justSwitched = false;
    try {
      justSwitched = sessionStorage.getItem("azizlabs:switched") === "1";
      sessionStorage.removeItem("azizlabs:switched");
    } catch (e) {}
    if (justSwitched) { return; }

    var path = window.location.pathname;
    var target = null;
    if (saved === "ru" && !/^\/ru(\/|$)/.test(path)) { target = "/ru/"; }
    else if (saved === "en" && /^\/ru(\/|$)/.test(path)) { target = "/"; }
    if (target && target !== path) { window.location.replace(target + window.location.hash); }
  })();

  // ---- 6. Footer year ------------------------------------------------------
  var y = document.querySelector("[data-year]");
  if (y) { y.textContent = String(new Date().getFullYear()); }
})();
