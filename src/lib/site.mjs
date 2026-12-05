// Shared helpers every page and section can use: links, media paths and the video tag.
import { html, attrs } from './html.mjs';

export const links = {
  home: '/',
  films: '/films/',
  film: key => `/films/#${key}`,
  installers: '/installers/',
  warranty: '/warranty/',
  dealer: '/dealer/',
  blog: '/blog/',
  post: slug => `/blog/${slug}/`,
  kit: '/#kit',
  // A quote link can pre-select a film in the form on the home page.
  quote: film => film ? `/?film=${encodeURIComponent(film)}#quote` : '/#quote',
};

// Pebble lives at /pebble/ until its subdomain is switched on in site.config.json.
export const pebbleUrl = cfg => cfg.pebble.useSubdomain ? cfg.pebble.subdomainUrl : cfg.pebble.path;

// Every clip has a video in /assets/v and a poster in /assets/p with the same name.
export const clip = (m, extra = {}) => ({ ...m, ...extra, src: `/assets/v/${m.clip}.mp4`, poster: `/assets/p/${m.clip}.webp` });

// A muted, looping clip that starts when it scrolls into view (see scripts/core.js).
// The poster loads lazily too, unless `eager` is set (only for the first thing on screen).
export function video(m, { label, cls, eager = false, auto = true, id } = {}) {
  return html`<video${attrs({
    id, class: cls, 'data-auto': auto, muted: true, playsinline: true, loop: true, preload: 'none',
    poster: eager ? m.poster : null, 'data-poster': eager ? null : m.poster, src: m.src, 'aria-label': label,
  })}></video>`;
}

// With "forms.endpoint": "netlify" in site.config.json, forms carry the attributes Netlify Forms looks for.
export const netlifyForm = (site, name) => site.cfg.forms.endpoint === 'netlify'
  ? html` data-netlify="true" netlify-honeypot="company"><input type="hidden" name="form-name" value="${name}"><p hidden><label>Leave empty <input name="company"></label></p` : html``;

export const filmByKey = (films, key) => films.find(f => f.key === key);
export const filmName = (films, key) => filmByKey(films, key)?.name || '';
