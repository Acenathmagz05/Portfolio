/* Contact form (validation + mailto:) */

document.addEventListener("DOMContentLoaded", function () {

  /* ---------- Setting: your email (change here if needed) ---------- */
  var MY_EMAIL = "acenathaniel.magbanua@gmail.com";

  /* =====================================================
     FEATURE 3: Contact form (validation + mailto:)
     No backend needed: we build a mailto: link from the
     form values and the visitor's email app opens.
     ===================================================== */
  var form = document.getElementById("contactForm");
  var statusEl = document.getElementById("formStatus");

  // Show or clear an error message under one field
  function setError(inputId, errorId, message) {
    var input = document.getElementById(inputId);
    var errorEl = document.getElementById(errorId);
    errorEl.textContent = message;
    input.closest(".field").classList.toggle("has-error", message !== "");
    input.setAttribute("aria-invalid", message !== "" ? "true" : "false");
    return message === "";   // true when the field is valid
  }

  // Simple email pattern check: something@something.something
  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function validateForm() {
    var name = document.getElementById("cName").value.trim();
    var email = document.getElementById("cEmail").value.trim();
    var subject = document.getElementById("cSubject").value.trim();
    var message = document.getElementById("cMessage").value.trim();

    var okName = setError("cName", "errName", name.length < 2 ? "Please enter your name." : "");
    var okEmail = setError("cEmail", "errEmail",
      email === "" ? "Please enter your email." :
      !isValidEmail(email) ? "Please enter a valid email address." : "");
    var okSubject = setError("cSubject", "errSubject", subject.length < 3 ? "Please enter a subject." : "");
    var okMessage = setError("cMessage", "errMessage", message.length < 10 ? "Message should be at least 10 characters." : "");

    return okName && okEmail && okSubject && okMessage;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();          // stop the page from reloading
    statusEl.textContent = "";

    if (!validateForm()) {
      statusEl.textContent = "Please fix the highlighted fields.";
      return;
    }

    var name = document.getElementById("cName").value.trim();
    var email = document.getElementById("cEmail").value.trim();
    var subject = document.getElementById("cSubject").value.trim();
    var message = document.getElementById("cMessage").value.trim();

    // Put the sender's details inside the email body
    var body = message + "\n\n--\nFrom: " + name + "\nEmail: " + email;

    // encodeURIComponent makes spaces and symbols safe for a link
    var mailtoLink = "mailto:" + MY_EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    window.location.href = mailtoLink;   // opens the email app
    statusEl.textContent = "Opening your email app... if nothing happens, email me directly at " + MY_EMAIL + ".";
    form.reset();
  });

  // Clear a field's error as soon as the visitor starts fixing it
  form.addEventListener("input", function (event) {
    var field = event.target.closest(".field");
    if (field && field.classList.contains("has-error")) {
      field.classList.remove("has-error");
      field.querySelector(".error").textContent = "";
    }
  });

});
