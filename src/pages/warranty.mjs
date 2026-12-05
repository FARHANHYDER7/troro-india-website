// Warranty page: /warranty/
import { html } from '../lib/html.mjs';

export default function warranty(site) {
  const w = site.settings.warrantyForms;
  return {
    path: '/warranty/',
    section: 'warranty',
    title: 'Warranty registration',
    description: 'Register your Troro paint protection film or window film warranty online with the roll ID from the box. AX10: 10 years, AX7 Pro: 7, AX5: 5.',
    breadcrumbs: [['Warranty', '/warranty/']],
    body: html`
<div class="page">
  <div class="ph">
    <p class="crumb"><a href="/">Troro India</a> / Warranty</p>
    <h1 class="disp">Warranty<br>registration</h1>
    <p class="lead">Register your Troro film after it's fitted. Choose your film type. The registration form opens in a new tab.</p>
  </div>
  <div class="wcards">
    <article class="wcard panel">
      <div><span class="k hot">AX10, AX7 Pro, AX5, AX3, AX4, AX6, AX1</span><h2 class="disp">Paint<br>protection film</h2><p>Register clear, colour and bike PPF.</p></div>
      <div><a class="abtn" href="${w.ppf}" target="_blank" rel="noopener">Register PPF warranty<svg><use href="#go"/></svg></a></div>
    </article>
    <article class="wcard panel">
      <div><span class="k hot">GS Ceramic, MQ Skin Care, sunroof, windshield</span><h2 class="disp">Window<br>film</h2><p>Register window, sunroof and windshield film.</p></div>
      <div><a class="abtn" href="${w.window}" target="_blank" rel="noopener">Register window film warranty<svg><use href="#go"/></svg></a></div>
    </article>
  </div>
  <div class="two">
    <div style="display:grid;gap:30px">
      <div style="display:grid;gap:14px"><h2 class="disp h-lg">Find your<br>roll ID</h2><p class="lead">The roll ID is the number printed under the barcode on your film box label. The form asks for it, so keep the box, or ask your installer for the number.</p></div>
      <div><span class="k">You'll need</span><ul class="checks" style="margin-top:8px"><li>Roll ID from the film box</li><li>Your car and its registration number</li><li>Your installer's name and the fitting date</li></ul></div>
      <p class="note">After fitting, skip the car wash for one week so the adhesive can bond fully to the paint.</p>
      <table class="terms">
        <tr><th scope="row">AX10</th><td>10 years</td></tr>
        <tr><th scope="row">AX7 Pro</th><td>7 years</td></tr>
        <tr><th scope="row">AX5</th><td>5 years</td></tr>
        <tr><th scope="row">Other films</th><td>Ask your installer</td></tr>
      </table>
    </div>
    <figure class="label-shot">
      <img src="/assets/p/box.webp" alt="A Troro paint protection film box" loading="lazy" decoding="async">
      <div class="lbl">
        <div>
          <img class="lbl-logo" src="/assets/brand/troro-logo.png" alt="Troro" loading="lazy">
          <p style="font-weight:600;margin-bottom:6px">Premium Paint Protection Film</p>
          <p>Item: AX7 Pro</p><p>Color: Transparent Gloss</p><p>Size: 1.52 &times; 15 m</p>
        </div>
        <div class="lbl-r"><span class="bars" aria-hidden="true"></span><span class="rid">2026081700083</span><span style="font-size:10px;letter-spacing:.1em;text-transform:uppercase">Roll ID</span></div>
      </div>
      <figcaption class="lbl-cap">Example label. Your roll ID will be different.</figcaption>
    </figure>
  </div>
</div>`,
  };
}
