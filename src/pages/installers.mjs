// Installer locator: /installers/  The studio list comes from data/installers.json (edited in the admin).
import { html } from '../lib/html.mjs';
import { links, netlifyForm } from '../lib/site.mjs';

export const PRODUCTS = ['Paint protection film', 'Colour PPF', 'Window film', 'Bike PPF'];

export default function installers(site) {
  const studios = site.installers.filter(s => s.active !== false);
  const samples = site.settings.installersAreSamples;
  return {
    path: '/installers/',
    section: 'installers',
    title: 'Find an authorised PPF installer near you',
    description: 'Find authorised Troro studios for paint protection film and window film near you. Search any area, city or PIN code in India and get directions.',
    breadcrumbs: [['Find an installer', '/installers/']],
    script: 'installers',
    noPrompt: true,
    data: { studios, products: PRODUCTS },
    // Real studios are described for Google once the sample listings are replaced.
    jsonld: samples ? [] : studios.map(s => ({ '@context': 'https://schema.org', '@type': 'AutoPartsStore', name: s.name, telephone: s.phone, openingHours: s.hours, address: { '@type': 'PostalAddress', streetAddress: s.address, addressLocality: s.city, addressCountry: 'IN' }, geo: { '@type': 'GeoCoordinates', latitude: s.lat, longitude: s.lng } })),
    body: html`
<div class="loc">
  <div class="loc-a">
    <p class="crumb"><a href="/">Troro India</a> / Installers</p>
    <h1 class="disp">Find an<br>installer</h1>
    <p class="lead">Search any area, city or PIN code in India. Studios are sorted by distance, with directions in Google Maps.</p>
    <div class="lsearch">
      <form id="lf" role="search" autocomplete="off">
        <label class="sr" for="lq">Area, city or PIN code</label>
        <input id="lq" name="q" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="lsugg" placeholder="Indiranagar, Kochi, 560038">
        <button type="button" id="lclear" aria-label="Clear search" hidden><svg viewBox="0 0 12 12"><path d="M1 1l10 10M11 1 1 11" stroke="currentColor" stroke-width="1.4"/></svg></button>
        <button type="submit" aria-label="Search"><svg><use href="#go"/></svg></button>
      </form>
      <ul class="lsugg" id="lsugg" role="listbox" aria-label="Places" hidden></ul>
    </div>
    <div class="lrow"><button class="abtn ghost" type="button" id="lme"><svg><use href="#pinico"/></svg>Use my location</button></div>
    <div class="fieldset"><span class="k">Films fitted</span><div class="chips" id="pf" role="group" aria-label="Filter by film">${['All', ...PRODUCTS].map((p, i) => html`<button type="button" class="chip" data-f="${p}" aria-pressed="${i === 0}">${p}</button>`)}</div></div>
  </div>
  <div class="loc-map" aria-label="Map of Troro studios"><div id="map"></div><p class="map-msg" id="map-msg">Loading the map</p></div>
  <div class="loc-b">
    <p class="lcount" id="lcount" aria-live="polite"><b>${studios.length} studios</b>. Search your area to sort them by distance.</p>
    <div id="list">${studios.map((s, i) => html`<article class="dcard" data-id="${s.id}"><header><h2><span class="num">${i + 1}</span>${s.name}</h2></header><p>${s.address}<br>${s.phone} &nbsp;/&nbsp; ${s.hours}</p><div class="prods">${(s.products || []).map(p => html`<span>${p}</span>`)}</div></article>`)}</div>
    ${site.cfg.forms.endpoint === 'netlify' ? html`<form name="studio-quote" hidden${netlifyForm(site, 'studio-quote')}><input name="studio"><input name="name"><input name="mobile"><input name="vehicle"><input name="product"></form>` : ''}
    <p class="note" style="margin-top:18px">Studios are being added city by city. Know a studio that should fit Troro? <a class="tl" href="${links.dealer}">Dealer applications</a></p>
  </div>
</div>`,
  };
}
