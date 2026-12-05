// Site footer.
import { html } from '../lib/html.mjs';
import { links, pebbleUrl } from '../lib/site.mjs';
import { socials } from './socials.mjs';

export function footer(site) {
  const { cfg, settings } = site;
  const year = new Date().getFullYear();
  return html`
<footer class="ft">
  <div class="ft-top">
    <div><div class="ft-logo"><img src="/assets/brand/troro-logo.png" alt="Troro" width="900" height="314" loading="lazy" decoding="async"></div>${socials(cfg)}</div>
    <div class="ft-cols">
      <div><h2 class="ft-h">Films</h2><a href="${links.film('ax10')}">AX10</a><a href="${links.film('ax7')}">AX7 Pro</a><a href="${links.film('ax5')}">AX5</a><a href="${links.film('gs')}">Window film</a><a href="${links.film('ax1')}">Bike PPF</a><a href="${pebbleUrl(cfg)}">Pebble PPF</a></div>
      <div><h2 class="ft-h">Owners</h2><a href="${links.installers}">Find an installer</a><a href="${links.warranty}">Warranty</a><a href="${links.kit}">Body kit</a><a href="${links.quote()}">Get a quote</a><a href="${links.blog}">Blog</a></div>
      <div><h2 class="ft-h">Company</h2><a href="${links.dealer}">Become a dealer</a><a href="mailto:${settings.contact.email}">Email us</a><a href="tel:${settings.contact.phone.replace(/\s/g, '')}">${settings.contact.phone}</a><a href="/admin/" rel="nofollow">Admin</a></div>
    </div>
  </div>
  <div class="ft-base"><span>&copy; ${year} ${cfg.name}, part of ${cfg.legalName}</span>${settings.installersAreSamples ? html`<span>Installer listings are samples for now</span>` : ''}<button type="button" id="totop">Back to top &uarr;</button></div>
</footer>`;
}
