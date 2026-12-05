// Home: every Troro film in one row that scrolls sideways.
import { html } from '../../lib/html.mjs';
import { clip, video, links, filmByKey } from '../../lib/site.mjs';

export function filmRow(site) {
  const cards = site.media.homeCards.map(c => clip(c));
  return html`
<section class="sec wrap" aria-labelledby="frow-h">
  <p class="stmt"><span class="lab" id="frow-h">Paint protection film</span>When the paint is covered, the road can do its worst. Self-healing film, cut to your car's own panels and fitted by studios trained on Troro.</p>
  <div class="frow-head"><span class="lab">Every Troro film. Scroll for more.</span><div class="frow-nav"><button type="button" class="prev" id="frow-prev" aria-label="Previous films"><svg><use href="#chev"/></svg></button><button type="button" id="frow-next" aria-label="Next films"><svg><use href="#chev"/></svg></button></div></div>
  <div class="frow" id="home-cards" aria-label="All Troro films">
    ${cards.map(c => {
      const f = filmByKey(site.films, c.film);
      return html`<a class="pcard" href="${links.film(f.key)}">${video(c, { label: `${f.name} fitted on a ${c.car}` })}<div class="pc-t"><h3>${f.name}</h3><span class="lab">${f.card.kind}<br>${f.card.line}</span></div><span class="sqb" aria-hidden="true"><svg><use href="#chev"/></svg></span><span class="lab spec-s">${c.car}</span></a>`;
    })}
  </div>
  <div class="frow-bar" aria-hidden="true"><i id="frow-thumb"></i></div>
</section>`;
}
