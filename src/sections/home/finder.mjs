// Home: installer search. It is a plain form, so it works even before the page script loads.
import { html } from '../../lib/html.mjs';
import { clip, video, links } from '../../lib/site.mjs';

export const finder = site => html`
<section class="wrap" aria-labelledby="finder-h" style="padding-bottom:clamp(70px,9vw,140px)">
  <div class="finder">
    ${video(clip(site.media.finder), { label: site.media.finder.car })}
    <div class="fin">
      <div><h2 class="disp" id="finder-h">Find an installer<br>near you</h2><p class="lead">Search any area, city or PIN code in India. We'll sort authorised studios by distance.</p></div>
      <div>
        <form class="hf" action="${links.installers}" method="get" role="search"><label class="sr" for="hq">Area, city or PIN code</label><input id="hq" name="q" placeholder="Indiranagar, Kochi, 560038" autocomplete="off"><button class="abtn" type="submit">Search</button></form>
        <a class="tl" href="${links.installers}?near=me">Use my location</a>
      </div>
    </div>
  </div>
</section>`;
