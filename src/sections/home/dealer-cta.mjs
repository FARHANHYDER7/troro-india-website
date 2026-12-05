// Home: invite studios to become Troro dealers.
import { html } from '../../lib/html.mjs';
import { clip, video, links } from '../../lib/site.mjs';

export const dealerCta = site => html`
<section class="wrap" aria-labelledby="dcta-h">
  <div class="split">
    <div class="stxt">
      <h2 id="dcta-h">Built around the studio</h2>
      <p class="lead">Every Troro film is fitted by a trained, authorised studio. Run a detailing or car care studio? Become a Troro dealer, get listed on the installer map and buy film direct.</p>
      <div class="acts"><a class="abtn" href="${links.dealer}">Become a dealer</a></div>
    </div>
    <div class="smedia">${video(clip(site.media.dealerHome), { label: 'Launch day at a new Troro studio' })}</div>
  </div>
</section>`;
