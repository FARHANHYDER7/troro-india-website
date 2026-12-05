// Home hero: a montage of real installs, with lagging slices of the same moment trailing to the right.
// Phones get a lighter file; the slices use a small low-bitrate copy. See scripts/home.js.
import { html } from '../../lib/html.mjs';
import { clip, links } from '../../lib/site.mjs';

export function hero(site) {
  const h = clip(site.media.hero);
  return html`
<section class="hero" id="hero" aria-labelledby="hero-h">
  <div class="hero-bg" id="hero-bg" aria-hidden="true" data-src="${h.src}" data-src-phone="/assets/v/${site.media.hero.clip}-m.mp4" data-src-echo="/assets/v/${site.media.hero.clip}-echo.mp4">
    <img class="blur" src="/assets/p/hero-blur.webp" alt="" width="360" height="640">
    <div class="main"><video id="hero-main" muted playsinline loop preload="none" poster="${h.poster}"></video></div>
  </div>
  <div class="hero-shade"></div>
  <div class="hero-copy">
    <h1 class="disp" id="hero-h">Protection.<br>Cut to fit.<span class="sr"> Paint protection film and window film in India.</span></h1>
    <p class="lab">Self-healing paint protection film and heat-rejecting window film, cut for your car and fitted by authorised studios across India.</p>
    <div class="acts"><a class="abtn" href="${links.installers}">Find an installer</a></div>
  </div>
</section>`;
}
