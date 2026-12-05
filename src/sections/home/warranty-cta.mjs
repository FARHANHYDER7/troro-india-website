// Home: warranty registration links.
import { html } from '../../lib/html.mjs';
import { links } from '../../lib/site.mjs';

export const warrantyCta = site => html`
<section class="sec wrap" aria-labelledby="wcta-h">
  <div class="wblock">
    <div class="wimg"><img src="/assets/p/box.webp" alt="A Troro film box with the roll ID label" loading="lazy" decoding="async"></div>
    <div class="wcardh">
      <span class="lab">Already protected?</span>
      <h2 id="wcta-h">Register your warranty with the roll ID from your film box.</h2>
      <p>It takes a couple of minutes. AX10 is covered for 10 years, AX7 Pro for 7 and AX5 for 5.</p>
      <div class="acts" style="justify-content:center"><a class="abtn" href="${site.settings.warrantyForms.ppf}" target="_blank" rel="noopener">PPF warranty</a><a class="abtn ghost" href="${site.settings.warrantyForms.window}" target="_blank" rel="noopener">Window film warranty</a></div>
      <a class="tl" href="${links.warranty}">Where's my roll ID?</a>
    </div>
  </div>
</section>`;
