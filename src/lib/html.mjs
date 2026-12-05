// Tiny HTML templating used by every page and section.
//
//   html`<p>${text}</p>`   escapes `text`, so data from the CMS can never break the page.
//   raw(string)            inserts trusted HTML as-is (rendered Markdown, inline SVG).
//   Arrays are joined, and null, undefined and false render as nothing.

class Safe {
  constructor(value) { this.value = value; }
  toString() { return this.value; }
}

export const raw = value => new Safe(String(value ?? ''));

export const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function render(value) {
  if (value == null || value === false) return '';
  if (value instanceof Safe) return value.value;
  if (Array.isArray(value)) return value.map(render).join('');
  return esc(value);
}

export function html(strings, ...values) {
  let out = strings[0];
  for (let i = 0; i < values.length; i++) out += render(values[i]) + strings[i + 1];
  return new Safe(out);
}

// Turns an object into HTML attributes: attrs({ href: '/x', hidden: true, title: null }) -> ' href="/x" hidden'
export function attrs(obj) {
  return raw(Object.entries(obj).map(([k, v]) => v == null || v === false ? '' : v === true ? ` ${k}` : ` ${k}="${esc(v)}"`).join(''));
}
