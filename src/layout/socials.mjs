// Icon-only links to maps, socials, WhatsApp and phone. The list lives in site.config.json.
import { html } from '../lib/html.mjs';

export const socials = cfg => html`<div class="soc">${cfg.socials.map(s => html`<a href="${s.url}"${s.url.startsWith('tel:') ? '' : html` target="_blank" rel="noopener"`} aria-label="${s.label}" title="${s.label}">${s.icon === 'jd' ? html`<b aria-hidden="true">Jd</b>` : html`<svg aria-hidden="true"><use href="#i-${s.icon}"/></svg>`}</a>`)}</div>`;
