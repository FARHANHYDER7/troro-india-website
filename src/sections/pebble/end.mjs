// Pebble: closing call to action and who markets it.
import { html } from '../../lib/html.mjs';

export function pebbleEnd(site, { quoteUrl, installersUrl }) {
  const m = site.pebble.marketedBy;
  return html`
<section class="peb-end wrap" aria-labelledby="peb-end-h">
  <img class="peb-mark" src="/assets/brand/pebble-logo-green.png" alt="" width="290" height="96" loading="lazy">
  <h2 class="disp h-lg" id="peb-end-h">Put Pebble on your car</h2>
  <div class="acts"><a class="abtn peb-btn" href="${quoteUrl}">Get a Pebble quote<svg><use href="#go"/></svg></a><a class="abtn ghost" href="${installersUrl}">Find an installer</a></div>
  <address class="peb-addr"><span class="lab">Marketed by</span>${m.name}<br>${m.address}<br><a href="tel:${m.phone.replace(/\s/g, '')}">${m.phone}</a></address>
</section>`;
}
