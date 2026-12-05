// Home: a band pointing to Pebble, Troro's premium film at a smarter price.
import { html } from '../../lib/html.mjs';
import { pebbleUrl } from '../../lib/site.mjs';
import { RING } from '../../lib/pebble-shape.mjs';

export const pebbleBand = site => html`
<section class="pband wrap" aria-labelledby="pband-h">
  <a class="pband-in" href="${pebbleUrl(site.cfg)}">
    <svg class="pband-ring" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${RING}" fill-rule="evenodd"/></svg>
    <div class="pband-t">
      <img src="/assets/brand/pebble-logo-green.png" alt="Pebble" width="290" height="96" loading="lazy" decoding="async">
      <h2 id="pband-h">Need premium PPF? Get Pebble.</h2>
      <p>Troro's 190-micron self-healing film, made with German TPU and USA adhesive technology, at a smarter price.</p>
    </div>
    <span class="abtn peb-btn">Explore Pebble<svg><use href="#go"/></svg></span>
  </a>
</section>`;
