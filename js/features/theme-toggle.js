/* Light / dark mode toggle */

document.addEventListener("DOMContentLoaded", function () {

  /* =====================================================
     FEATURE 4: Light / dark mode toggle
     The theme is the attribute data-theme="light" or "dark" on <html>.
     CSS changes all the colors from that one attribute.
     The choice is saved in localStorage so it is remembered.
     (The small script in <head> applies the saved theme before the page paints.)
     ===================================================== */
  var themeToggle = document.getElementById("themeToggle");
  var themeIcon = themeToggle.querySelector(".theme-ico");
  var themeLabel = themeToggle.querySelector(".theme-label");
  var root = document.documentElement;
  var themeColorMeta = document.querySelector('meta[name="theme-color"]');

  // Show what the button WILL do (so in dark mode it offers "Light mode")
  function updateThemeButton() {
    var isLight = root.getAttribute("data-theme") === "light";
    themeIcon.textContent = isLight ? "☀️" : "🌙";
    themeLabel.textContent = isLight ? "Dark mode" : "Light mode";
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
    if (themeColorMeta) { themeColorMeta.setAttribute("content", isLight ? "#F8FAFC" : "#0B1B28"); }
  }

  themeToggle.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}   // remember the choice
    updateThemeButton();
  });

  updateThemeButton();

});
