/* Mobile menu (slide-in sidebar) */

document.addEventListener("DOMContentLoaded", function () {

  /* =====================================================
     FEATURE 1: Mobile menu (slide-in sidebar)
     On phones the sidebar is hidden. Clicking the hamburger adds the
     class "is-open"; CSS slides the menu in. On desktop the sidebar
     is always visible, so this only matters on small screens.
     ===================================================== */
  var navToggle = document.getElementById("navToggle");
  var siteNav = document.getElementById("siteNav");
  var navOverlay = document.getElementById("navOverlay");

  function openMenu() {
    siteNav.classList.add("is-open");
    navOverlay.classList.add("is-visible");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Close menu");
  }

  function closeMenu() {
    siteNav.classList.remove("is-open");
    navOverlay.classList.remove("is-visible");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
  }

  navToggle.addEventListener("click", function () {
    if (siteNav.classList.contains("is-open")) { closeMenu(); } else { openMenu(); }
  });

  // Tapping the dark area closes the menu
  navOverlay.addEventListener("click", closeMenu);

  // Close the menu after tapping a page link (not the theme button)
  siteNav.addEventListener("click", function (event) {
    if (event.target.closest("a")) { closeMenu(); }
  });

  // Close the menu with the Escape key
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") { closeMenu(); }
  });

  // If the window becomes wide enough for the sidebar, reset the mobile menu
  var desktopQuery = window.matchMedia("(min-width: 1100px)");
  desktopQuery.addEventListener("change", closeMenu);

});
