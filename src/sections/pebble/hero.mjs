// Pebble hero: the Pebble logo is a window onto real Troro installs. The page pins while you scroll and the
// camera dives through the logo into the footage (scripts/pebble.js). Footage: Drive #81 BE 6, #162 VW,
// #96 Safari and #71 i20, 1.5 s each, used nowhere else on the site.
import { html } from '../../lib/html.mjs';
import { clip } from '../../lib/site.mjs';
import { OUTER, RING } from '../../lib/pebble-shape.mjs';

export function pebbleHero(site, { quoteUrl }) {
  const reel = clip(site.media.pebbleReel);
  const echo = html`<svg class="pe" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${OUTER}"/></svg>`;
  return html`
<div class="peb-hero" id="peb-hero">
  <div class="peb-pin">
    <div class="peb-stage" id="peb-stage" aria-hidden="true">
      <div class="peb-echo">${echo}${echo}${echo}</div>
      <div class="peb-win"><video id="peb-reel" data-auto muted playsinline loop preload="none" poster="${reel.poster}" src="${reel.src}"></video></div>
      <svg class="peb-ring" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${RING}" fill-rule="evenodd"/></svg>
    </div>
    <div class="peb-in">
      <p class="crumb"><a href="/">Troro India</a> / Pebble</p>
      <img class="peb-logo" src="/assets/brand/pebble-logo-green.png" alt="Pebble" width="290" height="96">
      <h1 class="disp">Drive longer.<br><span>Look better.</span><span class="sr"> Pebble premium paint protection film by Troro.</span></h1>
      <p class="peb-tag">Premium protection at a smarter price</p>
      <p class="lead">A 190-micron self-healing paint protection film from Troro, made with German TPU and USA adhesive technology.</p>
      <div class="acts"><a class="abtn peb-btn" href="${quoteUrl}">Get a Pebble quote<svg><use href="#go"/></svg></a><a class="abtn ghost" href="${site.pebble.brochure.pdf}" download><span class="wide-only">Download&nbsp;</span>brochure</a></div>
    </div>
  </div>
</div>`;
}
