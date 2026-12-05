// Pebble: specification table and brochure pages (figures in data/pebble.json).
import { html } from '../../lib/html.mjs';

export function pebbleSpecs(site) {
  const p = site.pebble;
  const pages = Array.from({ length: p.brochure.pages }, (_, i) => i + 1);
  return html`
<section class="peb-specs wrap" aria-labelledby="peb-spec-h">
  <div class="peb-sl">
    <h2 class="disp h-lg" id="peb-spec-h">Specifications</h2>
    <p class="lead">Figures from the Pebble brochure. Open a page to read it, or download the full PDF.</p>
    <div class="peb-pages" id="peb-pages">${pages.map(n => html`<button type="button" data-page="${n}" aria-label="Open brochure page ${n} of ${pages.length}"><img src="/assets/p/pebble-${n}-s.webp" alt="" width="520" height="735" loading="lazy" decoding="async"></button>`)}</div>
    <a class="tl" href="${p.brochure.pdf}" download>Download brochure (PDF, ${p.brochure.sizeLabel})</a>
  </div>
  <table class="peb-spec">
    <caption class="sr">Pebble PPF specifications</caption>
    <tbody>${p.specs.map(([k, v]) => html`<tr><th scope="row">${k}</th><td>${v}</td></tr>`)}</tbody>
  </table>
</section>`;
}
