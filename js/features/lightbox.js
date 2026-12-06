/* Image lightbox (modal preview) */

document.addEventListener("DOMContentLoaded", function () {

  /* =====================================================
     FEATURE 2B: Image lightbox (modal preview)
     Clicking a design or certificate thumbnail opens a big preview.
     ===================================================== */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxCaption = document.getElementById("lightboxCaption");
  var lightboxClose = document.getElementById("lightboxClose");
  var lastFocused = null;   // remembers which button opened the modal

  if (!lightbox || !lightboxImg || !lightboxCaption || !lightboxClose) return;

  function openLightbox(trigger) {
    var img = trigger.querySelector("img");
    lastFocused = trigger;
    lightboxImg.src = trigger.getAttribute("data-full");
    lightboxImg.alt = img ? img.alt : "";
    lightboxCaption.textContent = trigger.getAttribute("data-caption") || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";   // stop page scrolling behind the modal
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
    document.body.style.overflow = "";
    if (lastFocused) { lastFocused.focus(); }
  }

  document.querySelectorAll(".zoomable").forEach(function (trigger) {
    trigger.addEventListener("click", function () { openLightbox(trigger); });
  });

  lightboxClose.addEventListener("click", closeLightbox);

  // Clicking the dark area (not the image) also closes it
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) { closeLightbox(); }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !lightbox.hidden) { closeLightbox(); }
  });

});
