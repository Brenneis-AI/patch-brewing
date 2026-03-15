'use strict';

// ─── Google Maps Embed ───────────────────────────────────────────────────────
// When the client confirms their street address, replace the .img-placeholder
// inside #google-map with an <iframe> element:
//
// <iframe
//   src="https://maps.google.com/maps?q=[ENCODED+ADDRESS]&output=embed"
//   width="100%"
//   height="400"
//   style="border:0"
//   allowfullscreen=""
//   loading="lazy"
//   referrerpolicy="no-referrer-when-downgrade"
//   title="Patch Brewing Company location map"
// ></iframe>
//
// No JavaScript activation is required — remove .img-placeholder and insert
// the <iframe> directly in visit-us.html once the address is confirmed.
// ────────────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function () {

  var mapContainer = document.getElementById('google-map');
  if (!mapContainer) { return; }

  // If a real iframe is already present, nothing to do.
  // If only the placeholder div exists, leave it visible — the placeholder
  // content defined in the HTML is the correct preview state until the
  // client confirms their street address.
  var existingIframe = mapContainer.querySelector('iframe');
  if (existingIframe) {
    // iframe is present — map is already live, no action needed.
    return;
  }

  // Placeholder remains — no action. Placeholder HTML is managed in visit-us.html.

});
