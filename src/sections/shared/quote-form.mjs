// The quote form (on the home page, at /#quote). Submissions go through scripts/forms.js.
import { html } from '../../lib/html.mjs';
import { links, netlifyForm } from '../../lib/site.mjs';

export function quoteForm(site) {
  const c = site.settings.contact;
  const options = ['Not sure yet', ...site.films.map(f => f.name), 'Pebble PPF'];
  return html`
<section class="quote" id="quote" aria-labelledby="quote-h">
  <div class="q-l">
    <h2 class="disp h-lg" id="quote-h">Tell us about<br>the car</h2>
    <p class="lead">Your car and what you're after. We'll recommend the right film and send a quote for your vehicle.</p>
    <dl class="q-meta">
      <div><dt>Email</dt><dd><a href="mailto:${c.email}">${c.email}</a></dd></div>
      <div><dt>Phone and WhatsApp</dt><dd><a href="tel:${c.phone.replace(/\s/g, '')}">${c.phone}</a> &nbsp; <a class="tl" href="https://wa.me/${c.whatsapp}" target="_blank" rel="noopener">WhatsApp us</a></dd></div>
      <div><dt>Prefer a studio?</dt><dd><a class="tl" href="${links.installers}">Find an authorised installer</a></dd></div>
    </dl>
  </div>
  <div class="q-r">
    <form class="form" id="est" name="quote" data-form="quote" novalidate${netlifyForm(site, 'quote')}>
      <div class="grid2">
        <label class="f" for="e-name">Full name<input id="e-name" name="name" autocomplete="name" required></label>
        <label class="f" for="e-mob">Mobile<input id="e-mob" name="mobile" inputmode="numeric" autocomplete="tel" required></label>
      </div>
      <div class="grid2">
        <label class="f" for="e-city">City<input id="e-city" name="city" autocomplete="address-level2"></label>
        <label class="f" for="e-car">Car or bike<input id="e-car" name="vehicle" placeholder="Mahindra Thar"></label>
      </div>
      <label class="f" for="e-film">Film<select id="e-film" name="film">${options.map(o => html`<option>${o}</option>`)}</select></label>
      <label class="f" for="e-msg">Anything else (optional)<textarea id="e-msg" name="message" placeholder="Full body or front only? New car or already on the road?"></textarea></label>
      <p class="err" id="ee"></p>
      <div class="acts" style="justify-content:space-between"><span class="note">We only use your details to reply to this request.</span><button class="abtn" type="submit">Request my quote<svg><use href="#go"/></svg></button></div>
    </form>
    <div class="done" id="est-done" hidden>
      <div class="tick">&check;</div>
      <h2 class="disp h-lg">Request sent</h2>
      <p class="lead">Thanks. We'll get back to you with a quote for your vehicle.</p>
      <button class="xbtn" type="button" id="est-again">Send another request</button>
    </div>
  </div>
</section>`;
}
