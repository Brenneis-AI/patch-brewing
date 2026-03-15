'use strict';

// ─── FareHarbor Embed ────────────────────────────────────────────────────────
// The embed target for the FareHarbor booking widget is #fareharbor-widget.
// The embed code from fareharbor.com/embeds/book/patchbrewingco/ should be
// placed inside this div once the client confirms the embed code is unchanged.
//
// Example embed script tag (confirm with client before inserting):
//   <script src="https://fareharbor.com/embeds/book/patchbrewingco/?full-items=yes&flow=no"></script>
//
// Once the client confirms, replace the placeholder content inside
// .fareharbor-embed (#fareharbor-widget) with the FareHarbor-provided embed.
// No JavaScript activation is required here — FareHarbor provides its own
// embed script and initializes on load.
// ────────────────────────────────────────────────────────────────────────────

// ─── Netlify Forms — Developer Handoff Note ──────────────────────────────────
// The <form class="inquiry-form"> element requires two additions before
// Netlify Forms will detect and process submissions:
//
// 1. Add the `data-netlify="true"` attribute to the <form> tag.
// 2. Add a hidden input inside the form:
//      <input type="hidden" name="form-name" value="inquiry-form">
//
// These must be present in the HTML at deploy time — Netlify scans static
// HTML at build/deploy to register forms. Adding them after deploy via JS
// is not sufficient.
// ────────────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function () {

  var form = document.querySelector('form.inquiry-form');
  if (!form) { return; }

  var submitBtn = form.querySelector('button[type="submit"]');
  var successMsg = form.querySelector('.success-message');
  var errorMsg = form.querySelector('.error-message');

  // ── Validation helpers ──────────────────────────────────────────────────

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
  }

  function getField(name) {
    return form.querySelector('[name="' + name + '"]');
  }

  function validateForm() {
    var nameField = getField('name');
    var emailField = getField('email');
    var dateField = getField('event-date');
    var messageField = getField('message');

    if (!nameField || !nameField.value.trim()) { return false; }
    if (!emailField || !emailField.value.trim()) { return false; }
    if (!isValidEmail(emailField.value)) { return false; }
    if (!dateField || !dateField.value.trim()) { return false; }
    if (!messageField || !messageField.value.trim()) { return false; }

    return true;
  }

  // ── State helpers ───────────────────────────────────────────────────────

  function showLoading() {
    if (submitBtn) {
      submitBtn.textContent = 'Sending\u2026';
      submitBtn.disabled = true;
    }
  }

  function resetButton() {
    if (submitBtn) {
      submitBtn.textContent = 'Send My Inquiry';
      submitBtn.disabled = false;
    }
  }

  function showSuccess() {
    form.style.display = 'none';
    if (successMsg) {
      successMsg.classList.add('is-visible');
    }
  }

  function showError() {
    if (errorMsg) {
      errorMsg.classList.add('is-visible');
    }
    resetButton();
  }

  function hideMessages() {
    if (successMsg) { successMsg.classList.remove('is-visible'); }
    if (errorMsg) { errorMsg.classList.remove('is-visible'); }
  }

  // ── Form submission ─────────────────────────────────────────────────────

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    hideMessages();

    if (!validateForm()) {
      showError();
      return;
    }

    showLoading();

    var formData = new FormData(form);

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formData).toString()
    })
      .then(function (response) {
        if (response.ok) {
          showSuccess();
        } else {
          showError();
        }
      })
      .catch(function () {
        showError();
      });
  });

});
