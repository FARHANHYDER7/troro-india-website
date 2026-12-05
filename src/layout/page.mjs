// The page shell: <head> with every SEO tag, then header, content, footer and scripts.
//
// A page module returns:
//   {
//     path: '/films/',                  where the page is served
//     title, description,               for the <title>, Google and link previews
//     section: 'films',                 highlights the menu item
//     heroHeader: true,                 header starts see-through over a full-height picture
//     image: '/assets/...',             link preview picture (optional)
//     jsonld: [ {...} ],                extra structured data (optional)
//     breadcrumbs: [['Films', '/films/']],
//     preload: html`...`,               extra <head> tags (optional)
//     script: 'home',                   loads /js/home.js after /js/core.js
//     data: {...},                      JSON the page script reads with readData()
//     noPrompt: true,                   hide the Pebble prompt on this page
//     noindex: true,                    keep the page out of Google
//     body: html`...`
//   }
import { html, raw } from '../lib/html.mjs';
import { icons } from './icons.mjs';
import { header } from './header.mjs';
import { footer } from './footer.mjs';
import { pebblePrompt } from './pebble-prompt.mjs';

const abs = (cfg, p) => /^https?:/.test(p) ? p : cfg.url.replace(/\/$/, '') + p;
const ld = obj => raw(`<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`);

export function organization(site) {
  const { cfg, settings } = site;
  const c = settings.contact;
  return {
    '@context': 'https://schema.org', '@type': 'Organization', '@id': abs(cfg, '/#organization'),
    name: cfg.name, legalName: cfg.legalName, url: abs(cfg, '/'), logo: abs(cfg, '/assets/brand/troro-logo.png'),
    email: c.email, telephone: c.phone,
    address: { '@type': 'PostalAddress', streetAddress: c.address, addressLocality: c.city, addressRegion: c.region, postalCode: c.postalCode, addressCountry: 'IN' },
    sameAs: cfg.socials.map(s => s.url).filter(u => /^https:\/\/(www\.)?(instagram|youtube|facebook|jsdl|g\.page|maps\.app)/.test(u)),
  };
}

export function renderPage(site, page) {
  const { cfg, version } = site;
  const title = page.title ? `${page.title} | ${cfg.titleSuffix}` : cfg.defaultTitle;
  const description = page.description || cfg.defaultDescription;
  const url = page.canonical || abs(cfg, page.path);
  const image = abs(cfg, page.image || cfg.ogImage);
  const crumbs = page.breadcrumbs ? [['Home', '/'], ...page.breadcrumbs] : null;
  const structured = [
    ...(crumbs ? [{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(cfg, p) })) }] : []),
    ...(page.jsonld || []),
  ];
  const out = '<!doctype html>\n' + html`<html lang="${cfg.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${url}">
${page.noindex ? raw('<meta name="robots" content="noindex">\n') : ''}<meta property="og:type" content="${page.ogType || 'website'}">
<meta property="og:site_name" content="${cfg.name}">
<meta property="og:locale" content="${cfg.locale}">
<meta property="og:title" content="${page.title || cfg.defaultTitle}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="${cfg.themeColor}">
<link rel="icon" href="/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="alternate" type="application/rss+xml" title="${cfg.name} blog" href="/blog/feed.xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..125,400..700&display=swap" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..125,400..700&display=swap"></noscript>
<link rel="stylesheet" href="/css/site.css?v=${version}">
${page.preload || ''}<script>try{if(sessionStorage.getItem('troro-bar-off'))document.documentElement.classList.add('bar-off')}catch(_){}</script>
${structured.map(ld)}
</head>
<body class="${page.heroHeader ? 'has-hero' : ''}" data-forms="${cfg.forms.endpoint}">
${icons()}
<a class="skip" href="#main">Skip to content</a>
${header(site, page)}
<main id="main">
${page.body}
</main>
${footer(site)}
<div class="ov" id="ov" hidden></div>
<div class="toast" id="toast" role="status"></div>
${page.noPrompt ? '' : pebblePrompt(site)}
${page.data ? raw(`<script type="application/json" id="page-data">${JSON.stringify(page.data).replace(/</g, '\\u003c')}</script>`) : ''}
<script src="/js/core.js?v=${version}" defer></script>
${page.script ? html`<script src="/js/${page.script}.js?v=${version}" defer></script>` : ''}
</body>
</html>
`;
  if (!page.absoluteLinks) return out;
  // Pages served on another host (Pebble's subdomain) link back to the main site with its full address.
  const base = cfg.url.replace(/\/$/, '');
  return out.replace(/href="\/(?!assets\/|css\/|js\/|favicon|apple-touch|site\.webmanifest|blog\/feed)/g, `href="${base}/`);
}
