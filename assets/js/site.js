/* romeric.github.io: theme toggle, mobile menu, section highlighting.
   No libraries needed. The theme is first set by a tiny inline script in
   each page's <head> so the page never flashes the wrong colours */
(function () {
  var root = document.documentElement;
  var media = window.matchMedia("(prefers-color-scheme: dark)");

  /* ---- Theme ---- */
  function setTheme(theme, remember) {
    root.dataset.theme = theme;
    if (remember) { try { localStorage.setItem("theme", theme); } catch (e) {} }
    document.querySelectorAll(".theme-toggle").forEach(function (btn) {
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    });
    // Browser bar colour on phones
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (m) {
      m.setAttribute("content", theme === "dark" ? "#1e1b19" : "#f7f5f1");
    });
  }
  setTheme(root.dataset.theme || (media.matches ? "dark" : "light"), false);

  document.querySelectorAll(".theme-toggle").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setTheme(root.dataset.theme === "dark" ? "light" : "dark", true);
    });
  });
  // Follow the system setting until the visitor picks a theme themselves
  function followSystem(e) {
    var stored = null;
    try { stored = localStorage.getItem("theme"); } catch (err) {}
    if (!stored) setTheme(e.matches ? "dark" : "light", false);
  }
  if (media.addEventListener) media.addEventListener("change", followSystem);
  else if (media.addListener) media.addListener(followSystem);   // older Safari

  /* ---- Mobile menu ---- */
  var sidebar = document.querySelector(".sidebar");
  var menuBtn = document.querySelector(".menu-btn");
  var scrim = document.querySelector(".scrim");

  function setMenu(open) {
    if (!sidebar) return;
    sidebar.classList.toggle("open", open);
    if (menuBtn) menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  if (menuBtn) menuBtn.addEventListener("click", function () { setMenu(!sidebar.classList.contains("open")); });
  if (scrim) scrim.addEventListener("click", function () { setMenu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  document.querySelectorAll(".nav a").forEach(function (a) {
    a.addEventListener("click", function () { setMenu(false); });
  });

  /* ---- Highlight the nav entry of the section in view ---- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var sections = links
    .map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); })
    .filter(Boolean);

  function markActive() {
    var current = sections[0];
    var line = window.innerHeight * 0.3;
    sections.forEach(function (s) { if (s.getBoundingClientRect().top <= line) current = s; });
    // At the very bottom, the last section wins even if it is short
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = sections[sections.length - 1];
    links.forEach(function (a) {
      var on = current && a.getAttribute("href") === "#" + current.id;
      a.parentElement.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }
  if (sections.length) {
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(function () { markActive(); ticking = false; }); }
    }, { passive: true });
    window.addEventListener("resize", markActive);
    markActive();
  }

})();
