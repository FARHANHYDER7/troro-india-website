// Home: the body kit builder. The car drawing and the maths live in scripts/home.js.
import { html } from '../../lib/html.mjs';

export const bodyKit = () => html`
<section class="find kit" id="kit" aria-labelledby="kit-h">
  <div class="find-top"><span>Body kit &nbsp;/&nbsp; <em>cut from a 1.52 m roll</em></span></div>
  <div class="find-grid">
    <div class="find-l">
      <h2 class="disp h-xl" id="kit-h">Build your<br>body kit.</h2>
      <p class="lead">Pick a kit, or tap the panels you want covered. Every kit is plotted from your car's own panel shapes and cut from a 1.52 m roll.</p>
      <div class="kit-ctl">
        <div class="ctl"><span class="k">Kit</span><div class="chips" id="cs-kit" role="group" aria-label="Kit"></div></div>
        <div class="ctl"><span class="k">Body</span><div class="chips" id="cs-body" role="group" aria-label="Body type"></div></div>
        <div class="ctl"><span class="k">Film</span><div class="chips" id="cs-film" role="group" aria-label="Film"></div></div>
      </div>
      <div class="readout" aria-live="polite">
        <div class="big"><b id="cs-m">0</b><span>metres of film</span></div>
        <div class="rollbar" aria-hidden="true"><i id="cs-roll"></i></div>
        <div class="kit-log" id="cs-log"></div>
      </div>
      <div class="acts"><button class="abtn" type="button" id="cs-quote">Get a quote for this kit<svg><use href="#go"/></svg></button><button class="abtn ghost" type="button" id="cs-clear">Clear panels</button></div>
    </div>
    <figure class="kit-car">
      <svg id="cs-svg" viewBox="0 0 520 1000" role="group" aria-label="Car panels seen from above, front at the top. Select the panels to cover."></svg>
      <figcaption><span>Front of the car faces up</span><span id="cs-n">0/21 panels</span></figcaption>
    </figure>
  </div>
</section>`;
