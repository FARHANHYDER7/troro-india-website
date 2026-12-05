// Home: pinned scroll scene. Words light up, the footage grows to full screen, then a glass panel rises.
import { html } from '../../lib/html.mjs';
import { clip, links } from '../../lib/site.mjs';

const TITLE = 'Made for every panel, every road and every season.';

export function scene(site) {
  const s = clip(site.media.scene);
  return html`
<section class="scene" id="scene" aria-labelledby="scene-h">
  <div class="scene-pin" id="scene-pin">
    <div class="scene-title"><p id="scene-title">${TITLE.split(' ').map((w, i) => html`${i ? ' ' : ''}<span>${w}</span>`)}</p></div>
    <div class="scene-media"><video id="scene-video" muted playsinline loop preload="none" data-poster="${s.poster}" src="${s.src}" aria-label="AX7 Pro on a ${s.car}"></video></div>
    <div class="scene-panel" id="scene-panel">
      <div class="txt">
        <div><h2 id="scene-h">Which film is right for me?</h2><p>Choosing a film shouldn't feel complicated. Start with your car, the finish you want and how long you plan to keep it. We'll guide you from there.</p></div>
        <div class="acts"><a class="abtn" href="${links.films}">Compare films</a><a class="abtn ghost" href="${links.kit}">Build your body kit</a></div>
      </div>
      <div class="img"><img src="/assets/p/panel-box.webp" alt="A Troro paint protection film box" loading="lazy" decoding="async"></div>
    </div>
  </div>
</section>`;
}
