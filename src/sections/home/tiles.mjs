// Home: two big tiles for window film and bike PPF.
import { html } from '../../lib/html.mjs';
import { clip, video, links } from '../../lib/site.mjs';

export const tiles = site => html`
<section class="wrap" aria-label="Window film and bike PPF">
  <div class="tiles">${site.media.tiles.map(t => clip(t)).map(t => html`<a class="tile" href="${links.film(t.link)}">${video(t, { label: t.car })}<div class="tl-t"><div><h3>${t.title}</h3><p>${t.text}</p></div><span class="sqb" aria-hidden="true"><svg><use href="#chev"/></svg></span></div></a>`)}</div>
</section>`;
