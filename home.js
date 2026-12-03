/* =========================================================
   The Grand Vishala — Shared page script
   home.js  |  Loaded on index, menu, about and contact pages.
   Mobile navigation, solid header on scroll, footer year, and
   the About "Read More" toggle (home page only).
   ========================================================= */

(function () {
  "use strict";

  var header = document.getElementById("siteHeader");
  var hamburger = document.getElementById("hamburger");
  var navMenu = document.getElementById("navMenu");

  /* ---------------------------------------------------------
     1. Mobile menu (hamburger)
     --------------------------------------------------------- */
  function setMenu(open) {
    navMenu.classList.toggle("open", open);
    header.classList.toggle("menu-open", open);
    hamburger.setAttribute("aria-expanded", String(open));
    hamburger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (header && hamburger && navMenu) {
    hamburger.addEventListener("click", function () {
      setMenu(!navMenu.classList.contains("open"));
    });

    // Close the menu after choosing a link
    navMenu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });

    // Close with the Escape key
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navMenu.classList.contains("open")) {
        setMenu(false);
        hamburger.focus();
      }
    });

    // Reset when the window grows back to desktop width
    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) setMenu(false);
    });

    /* -------------------------------------------------------
       2. Header turns solid after scrolling
       ------------------------------------------------------- */
    var updateHeader = function () {
      header.classList.toggle("is-solid", window.scrollY > 40);
    };
    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();
  }

  /* ---------------------------------------------------------
     3. About Us preview: Read More / Read Less (home page only)
     --------------------------------------------------------- */
  var readBtn = document.getElementById("readMoreBtn");
  var aboutMore = document.getElementById("aboutMore");

  if (readBtn && aboutMore) {
    readBtn.addEventListener("click", function () {
      var open = aboutMore.classList.toggle("open");
      readBtn.textContent = open ? "Read Less" : "Read More";
      readBtn.setAttribute("aria-expanded", String(open));
    });
  }

  /* ---------------------------------------------------------
     4. Footer year
     --------------------------------------------------------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
