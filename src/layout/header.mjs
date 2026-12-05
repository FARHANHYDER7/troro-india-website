// Announcement bar, header, Films menu and the phone menu.
import { html, attrs } from '../lib/html.mjs';
import { links, pebbleUrl, clip, filmName } from '../lib/site.mjs';
import { socials } from './socials.mjs';

export function header(site, page) {
  const { cfg, settings, films, media } = site;
  const cur = key => attrs({ 'aria-current': page.section === key ? 'page' : null });
  const bar = settings.announcement;
  const megaCards = media.homeCards.slice(0, 3).map(c => clip(c));
  const pebble = pebbleUrl(cfg);
  return html`
<div class="top" id="top">
  ${bar.show ? html`<div class="bar" id="bar"><span class="long">${bar.text}</span><span class="short">${bar.short}</span><button type="button" id="bar-x" aria-label="Close announcement"><svg viewBox="0 0 12 12"><path d="M1 1l10 10M11 1 1 11" stroke="currentColor" stroke-width="1.4"/></svg></button></div>` : ''}
  <header class="hdr" id="hdr">
    <div class="hdr-l">
      <button class="burger" type="button" id="burger" aria-expanded="false" aria-controls="mnav" aria-label="Open menu"><span></span><span></span></button>
      <nav class="nav" aria-label="Main">
        <button type="button" id="films-btn" aria-expanded="false" aria-controls="mega"${cur('films')}>Films<svg><use href="#down"/></svg></button>
        <a href="${links.installers}"${cur('installers')}>Installers</a>
        <a href="${links.warranty}"${cur('warranty')}>Warranty</a>
        <a href="${links.dealer}"${cur('dealer')}>Dealers</a>
        <a href="${links.blog}"${cur('blog')}>Blog</a>
      </nav>
    </div>
    <a class="logo" href="/" aria-label="Troro India home"><img src="/assets/brand/troro-mark-silver.png" alt="Troro" width="272" height="312"></a>
    <div class="hdr-r">
      <a class="pbl" href="${pebble}" aria-label="Pebble, premium paint protection film"${cur('pebble')}><img src="/assets/brand/pebble-logo.png" alt="" width="290" height="96"></a>
      <a class="icon-btn" href="${links.installers}" aria-label="Find an installer"><svg><use href="#pinico"/></svg></a>
      <a class="abtn" href="${links.quote()}">Get a quote</a>
    </div>
  </header>
  <div class="mega" id="mega" aria-label="Films">
    <div class="mega-l">
      <a class="big" href="${links.film('ax10')}">AX10</a>
      <a class="big" href="${links.film('ax7')}">AX7 Pro</a>
      <a class="big" href="${links.film('ax5')}">AX5</a>
      <a class="big" href="${links.film('gs')}">Window film</a>
      <a class="big" href="${links.film('ax1')}">Bike PPF</a>
      <a class="big" href="${pebble}">Pebble</a>
      <div class="acts sm"><a class="tl" href="${links.films}">All films</a><a class="tl" href="${links.kit}">Build your body kit</a></div>
    </div>
    <div class="mega-r">${megaCards.map(c => html`<a class="mcard" href="${links.film(c.film)}"><img src="${c.poster}" alt="" loading="lazy" decoding="async" width="720" height="1280"><b>${filmName(films, c.film)}</b><span class="lab">${films.find(f => f.key === c.film)?.card.kind}</span></a>`)}</div>
  </div>
</div>
<div class="dim" id="dim"></div>
<nav class="mnav" id="mnav" aria-label="Menu">
  <a class="big" href="${links.films}">Films</a>
  <a class="big" href="${links.installers}">Installers</a>
  <a class="big" href="${links.warranty}">Warranty</a>
  <a class="big" href="${links.dealer}">Dealers</a>
  <a class="big" href="${links.blog}">Blog</a>
  <a class="big" href="${links.quote()}">Get a quote</a>
  <a class="big" href="${pebble}" aria-label="Pebble, premium paint protection film"><img src="/assets/brand/pebble-logo.png" alt="" width="290" height="96"><i>Premium PPF</i></a>
  <div class="sub"><a class="chip" href="${links.film('ax10')}">AX10</a><a class="chip" href="${links.film('ax7')}">AX7 Pro</a><a class="chip" href="${links.film('ax5')}">AX5</a><a class="chip" href="${links.kit}">Body kit</a></div>
  <div class="foot">${socials(cfg)}<a class="tl" href="mailto:${settings.contact.email}">${settings.contact.email}</a></div>
</nav>`;
}
