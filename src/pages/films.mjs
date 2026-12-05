// Films page: /films/  Every film with its specifications, rendered into the page for search engines.
import { html } from '../lib/html.mjs';
import { links, clip, video } from '../lib/site.mjs';

function specRows(f) {
  return [
    f.microns && ['Thickness', f.microns + ' microns'], f.warrantyYears && ['Warranty', f.warrantyYears + ' years'], f.finish && ['Finish', f.finish], f.surface && ['Surface', f.surface],
    f.material && ['Material', f.material], f.microns && ['Adhesive', 'USA Ashland'], f.microns && ['Self-healing', 'Yes, with heat'],
    f.gloss && ['Gloss at 60°', f.gloss], f.elongation && ['Elongation before break', f.elongation], f.antiYellowing && ['Anti-yellowing', f.antiYellowing], f.gloss && ['Fitting', 'Wet install only'],
    f.infrared && ['Infrared rejected', f.infrared], f.uv && ['UV blocked', f.uv], f.tser && ['Total solar energy rejected', f.tser], f.vlt && ['Visible light let through', f.vlt], f.mil && ['Thickness', f.mil + ' mil'],
  ].filter(Boolean);
}

export default function films(site) {
  const ex = clip(site.media.explainer);
  return {
    path: '/films/',
    section: 'films',
    title: 'Paint protection film and window film',
    description: 'Compare Troro films: AX10, AX7 Pro and AX5 PPF, matte and colour PPF, bike PPF, GS Ceramic and MQ Skin Care window film, sunroof film and windshield film.',
    breadcrumbs: [['Films', '/films/']],
    script: 'films',
    data: { explainer: { src: ex.src, poster: ex.poster, car: ex.car, film: ex.caption, wide: true, full: true } },
    body: html`
<div class="page">
  <div class="ph">
    <p class="crumb"><a href="/">Troro India</a> / Films</p>
    <h1 class="disp">The films</h1>
    <p class="lead">Every Troro paint protection film has a self-healing top coat and USA Ashland adhesive. Choose by finish, thickness and warranty.</p>
    <div class="acts"><button class="abtn ghost" type="button" id="play-explainer">How Troro PPF is made<svg><use href="#go"/></svg></button><a class="tl" href="${links.kit}">Build your body kit</a></div>
  </div>
  <nav class="fnav" aria-label="Films">${site.films.map(f => html`<a class="chip" href="#${f.key}">${f.name}</a>`)}</nav>
  <div id="films-list">${site.films.map(f => {
    const m = site.media.filmPage[f.key] && clip(site.media.filmPage[f.key]);
    const rows = specRows(f);
    return html`<article class="film" id="${f.key}">
      <div class="fm">${m ? html`${video(m, { label: `${f.name} on a ${m.car}` })}<span class="tag">${m.car}</span>` : ''}</div>
      <div class="fi">
        <div><span class="grp">${f.group}</span><h2 class="disp">${f.name}</h2><p>${f.what} ${f.note}</p></div>
        ${rows.length ? html`<table class="spec"><tbody>${rows.map(([k, v]) => html`<tr><th scope="row">${k}</th><td>${v}</td></tr>`)}</tbody></table>` : html`<p class="note">Full specifications coming soon.</p>`}
        <div class="acts"><a class="abtn" href="${links.quote(f.name)}">Get a quote<svg><use href="#go"/></svg></a><a class="tl" href="${links.installers}">Find an installer</a></div>
      </div>
    </article>`;
  })}</div>
</div>`,
  };
}
