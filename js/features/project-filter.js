/* Project category filter */

document.addEventListener("DOMContentLoaded", function () {

  /* =====================================================
     FEATURE 2A: Project category filter
     Each card has data-category="graphic" or "frontend".
     Each button has data-filter="all" | "graphic" | "frontend".
     ===================================================== */
  var filterButtons = document.querySelectorAll(".filter-btn");
  var projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var filter = button.getAttribute("data-filter");

      // Update which button looks active
      filterButtons.forEach(function (b) {
        var active = b === button;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      // Show matching cards, hide the others
      projectCards.forEach(function (card) {
        var matches = filter === "all" || card.getAttribute("data-category") === filter;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

});
