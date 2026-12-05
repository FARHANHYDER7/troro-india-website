// Pebble page: /pebble/ (or its own subdomain, see "pebble" in site.config.json).
import { html } from '../lib/html.mjs';
import { links } from '../lib/site.mjs';
import { HOLE } from '../lib/pebble-shape.mjs';
import { pebbleHero } from '../sections/pebble/hero.mjs';
import { pebbleWhy } from '../sections/pebble/why.mjs';
import { pebbleStack } from '../sections/pebble/film-stack.mjs';
import { pebbleSpecs } from '../sections/pebble/specs.mjs';
import { pebbleEnd } from '../sections/pebble/end.mjs';

export default function pebble(site) {
  const { cfg } = site;
  const sub = cfg.pebble.useSubdomain;
  // On its own subdomain, links back to the main site must carry the main domain.
  const main = p => sub ? cfg.url.replace(/\/$/, '') + p : p;
  const ctx = { quoteUrl: main(links.quote('Pebble PPF')), installersUrl: main(links.installers) };
  return {
    path: '/pebble/',
    canonical: sub ? cfg.pebble.subdomainUrl : null,
    absoluteLinks: sub,
    section: 'pebble',
    heroHeader: true,
    noPrompt: true,
    title: 'Pebble premium paint protection film',
    description: 'Pebble by Troro: 190-micron self-healing paint protection film with German TPU and USA adhesive technology. Premium protection at a smarter price.',
    image: '/assets/og/pebble.jpg',
    breadcrumbs: [['Pebble', '/pebble/']],
    script: 'pebble',
    data: { hole: HOLE, brochure: site.pebble.brochure },
    body: html`
<div class="peb">
${pebbleHero(site, ctx)}
${pebbleWhy(site)}
${pebbleStack(site)}
${pebbleSpecs(site)}
${pebbleEnd(site, ctx)}
</div>`,
  };
}
