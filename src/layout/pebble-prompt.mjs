// "Need premium PPF? Get Pebble." Slides in once the visitor scrolls (scripts/core.js), and stays closed for the visit once dismissed.
import { html } from '../lib/html.mjs';
import { pebbleUrl } from '../lib/site.mjs';
import { RING } from '../lib/pebble-shape.mjs';

export const pebblePrompt = site => html`
<aside class="pp" id="pp" aria-label="Pebble" hidden>
  <a class="pp-link" href="${pebbleUrl(site.cfg)}">
    <svg class="pp-ring" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${RING}" fill-rule="evenodd"/></svg>
    <span class="pp-t"><b>Need premium PPF?</b><span>Get Pebble: 190-micron self-healing film at a smarter price.</span></span>
    <span class="pp-go">Get Pebble &rarr;</span>
  </a>
  <button class="pp-x" type="button" aria-label="Hide the Pebble suggestion"><svg><use href="#x"/></svg></button>
</aside>`;
