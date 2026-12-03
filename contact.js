/* =========================================================
   The Grand Vishala — Contact form
   contact.js  |  Frontend validation for contact.html.
   Reuses the validators and field helpers exposed by auth.js
   (window.GVForm), so auth.js must load first.

   IMPORTANT: Nothing is sent anywhere. A backend is required
   to deliver messages.
   ========================================================= */

(function () {
  "use strict";

  var form = document.getElementById("contactForm");
  if (!form || !window.GVForm) return;

  var F = window.GVForm;
  var V = F.Validators;

  function $(id) { return document.getElementById(id); }

  var fullName = $("fullName");
  var email = $("email");
  var mobile = $("mobile");
  var subject = $("subject");
  var message = $("message");
  var counter = $("charCount");
  var btn = $("submitBtn");

  var rules = [
    { input: fullName, validate: function () { return V.fullName(fullName.value); } },
    { input: email, validate: function () { return V.email(email.value); } },
    // Mobile is optional: only check the format when something is typed
    { input: mobile, validate: function () { return mobile.value.trim() === "" ? "" : V.mobile(mobile.value); } },
    { input: subject, validate: function () {
        var v = subject.value.trim();
        if (v === "") return "Subject is required.";
        if (v.length < 3) return "Subject must be at least 3 characters.";
        return "";
    } },
    { input: message, validate: function () {
        var v = message.value.trim();
        if (v === "") return "Message is required.";
        if (v.length < 10) return "Please write at least 10 characters.";
        return "";
    } }
  ];
  F.bindLiveValidation(rules);

  // Mobile: allow only digits, +, spaces and dashes while typing
  mobile.addEventListener("input", function () {
    mobile.value = mobile.value.replace(/[^\d+\s-]/g, "");
  });

  // Character counter
  function updateCount() {
    counter.textContent = message.value.length + " / " + message.maxLength;
  }
  message.addEventListener("input", updateCount);
  updateCount();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    F.clearMessage();

    if (!F.validateAll(rules)) {
      F.showMessage("error", "Please fix the highlighted fields and try again.");
      return;
    }

    // TODO (backend phase): POST the form to the server here.
    btn.disabled = true;
    btn.textContent = "Sending...";
    window.setTimeout(function () {
      btn.disabled = false;
      btn.textContent = "Send message";
      F.showMessage("success", "Thank you. Your details look good, but the message was not sent because the website is not connected to a server yet.");
      form.reset();
      updateCount();
      form.querySelectorAll(".field").forEach(function (f) { f.classList.remove("is-valid", "has-error"); });
    }, 600);
  });
})();
