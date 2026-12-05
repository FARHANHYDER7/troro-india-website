// Home: three features. On wide screens the footage stays pinned and follows the item you're reading.
import { html } from '../../lib/html.mjs';
import { clip, video } from '../../lib/site.mjs';

export function features(site) {
  const items = site.media.features.map(f => clip(f));
  return html`
<section class="sec wrap" aria-labelledby="feat-h">
  <p class="stmt"><span class="lab" id="feat-h">Features</span>Every layer has a job. From the self-healing top coat to the adhesive underneath, each one keeps the paint looking new.</p>
  <div class="feat">
    <div class="feat-pin" id="feat-pin" aria-hidden="true">${items.map((f, i) => html`<video class="${i ? '' : 'on'}" muted playsinline loop preload="none" data-poster="${f.poster}" src="${f.src}"></video>`)}</div>
    <div class="feat-list" id="feat-list">${items.map((f, i) => html`<article class="fitem${i ? '' : ' on'}" data-i="${i}"><span class="ico"><svg><use href="#${f.icon}"/></svg></span><h3>${f.title}</h3><p>${f.text}</p><div class="media">${video(f, { label: f.car })}</div></article>`)}</div>
  </div>
</section>`;
}
