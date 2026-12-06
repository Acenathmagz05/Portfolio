/* Skill bars fill when scrolled into view */

document.addEventListener("DOMContentLoaded", function () {

  /* =====================================================
     Skill bars: fill up when they scroll into view
     ===================================================== */
  var bars = document.querySelectorAll(".bar-fill");

  if ("IntersectionObserver" in window) {
    var barObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    bars.forEach(function (bar) { barObserver.observe(bar); });
  } else {
    // Old browsers: just show the bars filled
    bars.forEach(function (bar) { bar.classList.add("animate"); });
  }

});
