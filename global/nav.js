/**
 * Patch Brewing Company — Global Navigation JS
 * File: global/nav.js
 * Generated: 2026-03-15
 * Agent: UI/UX Designer (Agent 3)
 *
 * Functions:
 *   1. Mobile nav toggle — hamburger open/close with overlay
 *   2. Copyright year — populates #copyright-year
 *   3. IntersectionObserver — section entrance animations (.section-animate)
 *   4. Nav close on link click — mobile nav closes on any .nav__link tap
 */

(function () {
  'use strict';

  /* ============================================================
     1. MOBILE NAV TOGGLE
     - Hamburger button toggles .nav__mobile-menu open/closed
     - Toggles .is-open on mobile menu panel
     - Toggles aria-expanded on toggle button
     - Injects <div class="nav-overlay"> into body dynamically
     - Overlay click closes nav
     - ESC key closes nav
  ============================================================ */

  var toggle = document.querySelector('.nav__toggle');
  var mobileMenu = document.querySelector('.nav__mobile-menu');
  var overlay = null;

  function createOverlay() {
    if (overlay) return overlay;
    overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.addEventListener('click', closeNav);
    document.body.appendChild(overlay);
    return overlay;
  }

  function openNav() {
    if (!toggle || !mobileMenu) return;
    mobileMenu.classList.add('is-open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Close navigation menu');
    document.body.style.overflow = 'hidden';
    createOverlay();
  }

  function closeNav() {
    if (!toggle || !mobileMenu) return;
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation menu');
    document.body.style.overflow = '';
    if (overlay && overlay.parentNode) {
      overlay.parentNode.removeChild(overlay);
      overlay = null;
    }
  }

  function isNavOpen() {
    return toggle && toggle.getAttribute('aria-expanded') === 'true';
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      if (isNavOpen()) {
        closeNav();
      } else {
        openNav();
      }
    });
  }

  // ESC key closes nav
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Escape' || e.key === 'Esc') && isNavOpen()) {
      closeNav();
      if (toggle) toggle.focus();
    }
  });


  /* ============================================================
     4. NAV CLOSE ON LINK CLICK
     Mobile nav closes when any .nav__link is tapped.
     This fires before navigation occurs, so the menu closes
     cleanly as the new page loads.
  ============================================================ */

  var navLinks = document.querySelectorAll('.nav__link');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (isNavOpen()) {
        closeNav();
      }
    });
  });


  /* ============================================================
     2. COPYRIGHT YEAR
     Populates <span id="copyright-year"> with the current year.
     The span content is empty in static HTML — this fills it.
  ============================================================ */

  var yearSpan = document.getElementById('copyright-year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }


  /* ============================================================
     3. INTERSECTION OBSERVER — SECTION ENTRANCE ANIMATIONS
     Watches all elements with class .section-animate.
     Adds .is-visible when they cross the viewport threshold.
     Fires once per element — unobserves after trigger.
     Threshold: 0.15 (15% of element visible triggers animation).
     CSS handles the actual transition (opacity + translateY).
  ============================================================ */

  function initSectionAnimations() {
    var animatables = document.querySelectorAll('.section-animate');
    if (!animatables.length) return;

    // Respect user's prefers-reduced-motion preference
    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      // Skip animation — make all elements immediately visible
      animatables.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target); // Fires once only
          }
        });
      },
      {
        threshold: 0.15
      }
    );

    animatables.forEach(function (el) {
      observer.observe(el);
    });
  }

  // Run after DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSectionAnimations);
  } else {
    initSectionAnimations();
  }

}());
