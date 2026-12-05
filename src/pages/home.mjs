// Home page: /
import { html } from '../lib/html.mjs';
import { links } from '../lib/site.mjs';
import { organization } from '../layout/page.mjs';
import { hero } from '../sections/home/hero.mjs';
import { filmRow } from '../sections/home/film-row.mjs';
import { scene } from '../sections/home/scene.mjs';
import { features } from '../sections/home/features.mjs';
import { tiles } from '../sections/home/tiles.mjs';
import { bodyKit } from '../sections/home/body-kit.mjs';
import { fitted, galleryData } from '../sections/home/fitted.mjs';
import { pebbleBand } from '../sections/home/pebble-band.mjs';
import { dealerCta } from '../sections/home/dealer-cta.mjs';
import { warrantyCta } from '../sections/home/warranty-cta.mjs';
import { finder } from '../sections/home/finder.mjs';
import { quoteForm } from '../sections/shared/quote-form.mjs';

export default function home(site) {
  const { cfg } = site;
  return {
    path: '/',
    section: 'home',
    heroHeader: true,
    description: cfg.defaultDescription,
    script: 'home',
    preload: html`<link rel="preload" as="image" href="/assets/p/${site.media.hero.clip}.webp" fetchpriority="high">\n`,
    jsonld: [
      organization(site),
      { '@context': 'https://schema.org', '@type': 'WebSite', name: cfg.name, url: cfg.url.replace(/\/$/, '') + '/', publisher: { '@id': cfg.url.replace(/\/$/, '') + '/#organization' } },
    ],
    data: {
      gallery: galleryData(site),
      films: site.films.map(f => ({ name: f.name, yrs: f.warrantyYears || null })),
    },
    body: html`
${hero(site)}
${filmRow(site)}
${scene(site)}
${features(site)}
${tiles(site)}
${bodyKit(site)}
${fitted(site)}
${pebbleBand(site)}
${dealerCta(site)}
${warrantyCta(site)}
${finder(site)}
${quoteForm(site)}`,
  };
}
