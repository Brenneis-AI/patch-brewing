'use strict';

// ─── Netlify Forms — Developer Handoff Note ──────────────────────────────────
// The <form class="contact-form"> element requires two additions before
// Netlify Forms will detect and process submissions:
//
// 1. Add the `data-netlify="true"` attribute to the <form> tag.
// 2. Add a hidden input inside the form:
//      <input type="hidden" name="form-name" value="contact">
//
// The form already has name="contact" on the element itself — the hidden input
// must also be present for Netlify Forms fetch submissions to route correctly.
// These must be present in the HTML at deploy time — Netlify scans static
// HTML at build/deploy to register forms.
// ────────────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function () {

  var form = document.querySelector('form.contact-form');
  if (!form) { return; }

  var submitBtn = form.querySelector('button[type="submit"]');
  var successMsg = document.querySelector('.contact-form-wrap .success-message');
  var errorMsg = document.querySelector('.contact-form-wrap .error-message');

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
    var subjectField = getField('subject');
    var messageField = getField('message');

    if (!nameField || !nameField.value.trim()) { return false; }
    if (!emailField || !emailField.value.trim()) { return false; }
    if (!isValidEmail(emailField.value)) { return false; }
    if (!subjectField || !subjectField.value || subjectField.value === '') { return false; }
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
      submitBtn.textContent = 'Send It';
      submitBtn.disabled = false;
    }
  }

  function showSuccess() {
    form.style.display = 'none';
    if (successMsg) {
      successMsg.classList.add('is-visible');
      successMsg.removeAttribute('aria-hidden');
    }
  }

  function showError() {
    if (errorMsg) {
      errorMsg.classList.add('is-visible');
      errorMsg.removeAttribute('aria-hidden');
    }
    resetButton();
  }

  function hideMessages() {
    if (successMsg) {
      successMsg.classList.remove('is-visible');
      successMsg.setAttribute('aria-hidden', 'true');
    }
    if (errorMsg) {
      errorMsg.classList.remove('is-visible');
      errorMsg.setAttribute('aria-hidden', 'true');
    }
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
