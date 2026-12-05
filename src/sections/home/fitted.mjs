// Home: "Fitted across India", a wall of real installs. All tiles are in the page for search engines;
// scripts/home.js filters them and shows eight at a time.
import { html } from '../../lib/html.mjs';
import { clip, filmName } from '../../lib/site.mjs';

const FILTERS = [['all', 'All'], ['ppf', 'Clear PPF'], ['colour', 'Colour'], ['window', 'Window film'], ['bike', 'Bikes']];

export function fitted(site) {
  const wall = site.media.gallery.map(g => clip(g, { cat: site.films.find(f => f.key === g.film).category, filmName: filmName(site.films, g.film) }));
  return html`
<section class="sec wrap" id="fitted" aria-labelledby="fitted-h" style="padding-top:0">
  <div class="grid-head"><h2 class="lab" id="fitted-h">Fitted across India. Real cars from authorised Troro studios. Tap any car to watch.</h2><div class="chips" id="wall-chips" role="group" aria-label="Filter by film">${FILTERS.map(([k, l], i) => html`<button type="button" class="chip" data-f="${k}" aria-pressed="${i === 0}">${l}</button>`)}</div></div>
  <div class="reels" id="wall">${wall.map((m, i) => html`<button class="reel" type="button" data-g="${i}" data-cat="${m.cat}"${i >= 8 ? html` hidden` : ''} aria-label="Play ${m.car}, ${m.filmName}"><img src="${m.poster}" alt="${m.filmName} on a ${m.car}" loading="lazy" decoding="async" width="720" height="1280"><video muted playsinline loop preload="none" data-src="${m.src}"></video><svg class="ic" aria-hidden="true"><use href="#playico"/></svg><span class="cap"><b>${m.car}</b><span>${m.filmName}</span></span></button>`)}</div>
  <div class="more-row"><button class="abtn dark" type="button" id="wall-more">Load more</button></div>
</section>`;
}

export const galleryData = site => site.media.gallery.map(g => { const c = clip(g); return { src: c.src, poster: c.poster, car: g.car, film: filmName(site.films, g.film) }; });
