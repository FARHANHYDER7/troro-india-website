// Dealer page: /dealer/
import { html } from '../lib/html.mjs';
import { clip, video, netlifyForm } from '../lib/site.mjs';

export default function dealer(site) {
  const d = clip(site.media.dealerPage);
  return {
    path: '/dealer/',
    section: 'dealer',
    title: 'Become a Troro dealer',
    description: 'Run a detailing studio? Become an authorised Troro dealer: get listed on the installer map, buy PPF and window film direct, and get installation training.',
    breadcrumbs: [['Become a dealer', '/dealer/']],
    script: 'dealer',
    data: { reel: { src: d.src, poster: d.poster, car: d.car, film: d.caption } },
    body: html`
<div class="page">
  <div class="ph">
    <p class="crumb"><a href="/">Troro India</a> / Dealers</p>
    <h1 class="disp">Become a<br>Troro dealer</h1>
    <p class="lead">Offer Troro paint protection film and window film at your studio. Tell us about your business and our team will get in touch.</p>
  </div>
  <div class="two">
    <div>
      <div class="points">
        <div><h2>Listed on the installer map</h2><p>Customers near you find your studio, with your address, phone and the films you fit.</p></div>
        <div><h2>Film supplied direct</h2><p>The full AX range of PPF, colour PPF, bike PPF and window film.</p></div>
        <div><h2>Warranty-backed films</h2><p>Your customers register their warranty online with the roll ID from each box.</p></div>
        <div><h2>Training and support</h2><p>Installation training and dealer support. Details coming soon.</p></div>
      </div>
      <div class="vtiles"><button class="vtile" type="button" id="dealer-play" aria-label="Play ${d.car}"><span class="v">${video(d)}</span><span class="tc"><b>${d.car}</b>${d.caption}</span></button></div>
    </div>
    <div class="panel">
      <form class="form" id="df" name="dealer" data-form="dealer" novalidate${netlifyForm(site, 'dealer')}>
        <h2 class="disp h-md">Dealer application</h2>
        <div class="grid2">
          <label class="f" for="d-biz">Business name<input id="d-biz" name="business" autocomplete="organization" required></label>
          <label class="f" for="d-name">Contact person<input id="d-name" name="name" autocomplete="name" required></label>
        </div>
        <div class="grid2">
          <label class="f" for="d-mob">Mobile<input id="d-mob" name="mobile" inputmode="numeric" autocomplete="tel" required></label>
          <label class="f" for="d-mail">Email<input id="d-mail" name="email" type="email" autocomplete="email"></label>
        </div>
        <div class="grid2">
          <label class="f" for="d-city">City<input id="d-city" name="city" autocomplete="address-level2" required></label>
          <label class="f" for="d-yrs">Years in business<select id="d-yrs" name="years"><option>Less than 1 year</option><option>1 to 3 years</option><option>3 to 5 years</option><option>More than 5 years</option></select></label>
        </div>
        <label class="f" for="d-addr">Studio address<textarea id="d-addr" name="address" rows="2"></textarea></label>
        <div class="fieldset"><span class="k">Services you offer today</span><div class="chips" id="d-svc">${['PPF', 'Window film', 'Ceramic coating', 'Detailing', 'Wraps'].map(s => html`<button type="button" class="chip" aria-pressed="false">${s}</button>`)}</div></div>
        <p class="err" id="de"></p>
        <div class="acts" style="justify-content:space-between"><span class="note">Troro's dealer team reviews every application.</span><button class="abtn" type="submit">Send application<svg><use href="#go"/></svg></button></div>
      </form>
      <div class="done" id="df-done" hidden>
        <div class="tick">&check;</div>
        <h2 class="disp h-md">Application sent</h2>
        <p class="lead">Thanks. Troro's dealer team will contact you about next steps.</p>
      </div>
    </div>
  </div>
</div>`,
  };
}
