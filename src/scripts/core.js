/* Shared by every page: helpers, header and menus, videos, the player overlay, the Pebble prompt and form sending.
   Page scripts (home.js, installers.js, ...) load after this one and use the helpers below. */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp01 = x => Math.max(0, Math.min(1, x));
const easeIO = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const readData = () => { try { return JSON.parse($('#page-data')?.textContent || '{}'); } catch (_) { return {}; } };
const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2800); };

/* ---------- Old links and admin invites ---------- */
// The first version of the site was one page with links like /#films. Send those to the real pages.
const oldLinks = () => {
  const h = location.hash.slice(1);
  if (/(invite|recovery|confirmation|email_change)_token=/.test(h)) { location.replace('/admin/' + location.hash); return; }
  const map = { films: '/films/', installers: '/installers/', warranty: '/warranty/', dealer: '/dealer/', pebble: '/pebble/', blog: '/blog/', admin: '/admin/', contact: '/#quote', cut: '/#kit' };
  if (location.pathname === '/' && map[h]) location.replace(map[h]);
};
oldLinks();
addEventListener('hashchange', oldLinks);

/* ---------- Header: announcement bar, Films menu, phone menu ---------- */
const top_ = $('#top'), mnav = $('#mnav'), burger = $('#burger'), mega = $('#mega'), dim = $('#dim'), filmsBtn = $('#films-btn');
$('#bar-x')?.addEventListener('click', () => { document.documentElement.classList.add('bar-off'); try { sessionStorage.setItem('troro-bar-off', '1'); } catch (_) {} });
const openMega = () => { mega.classList.add('open'); dim.classList.add('on'); filmsBtn.setAttribute('aria-expanded', 'true'); top_.classList.add('menu-open'); };
function closeMega() { mega.classList.remove('open'); dim.classList.remove('on'); filmsBtn.setAttribute('aria-expanded', 'false'); if (!mnav.classList.contains('open')) top_.classList.remove('menu-open'); }
let megaT;
filmsBtn.addEventListener('mouseenter', () => { if (finePointer) { clearTimeout(megaT); openMega(); } });
filmsBtn.addEventListener('click', () => mega.classList.contains('open') ? closeMega() : openMega());
top_.addEventListener('mouseleave', () => { megaT = setTimeout(closeMega, 180); });
mega.addEventListener('mouseenter', () => clearTimeout(megaT));
$$('.nav a').forEach(a => a.addEventListener('mouseenter', closeMega));
dim.addEventListener('click', closeMega);
function closeMenu() { mnav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Open menu'); if (!mega.classList.contains('open')) top_.classList.remove('menu-open'); document.body.style.overflow = ''; }
burger.addEventListener('click', () => {
  const o = !mnav.classList.contains('open');
  mnav.classList.toggle('open', o); top_.classList.toggle('menu-open', o);
  burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Close menu' : 'Open menu');
  document.body.style.overflow = o ? 'hidden' : '';
});
// Links to a part of the current page (like /#quote while on the home page) close the menus first.
document.addEventListener('click', e => { if (e.target.closest('#mnav a, #mega a')) { closeMenu(); closeMega(); } });
$('#totop')?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }));

// Pages that open on a full-height picture keep the header see-through until you scroll.
const hasHero = document.body.classList.contains('has-hero');
const onScrollHeader = () => top_.classList.toggle('solid', !hasHero || scrollY > 30);
addEventListener('scroll', onScrollHeader, { passive: true });
onScrollHeader();

/* ---------- Videos: play when on screen, pause when not; posters load just before they're needed ---------- */
const io = (cb, opts) => 'IntersectionObserver' in window ? new IntersectionObserver(cb, opts) : null;
const vio = io(es => es.forEach(en => {
  const v = en.target;
  if (en.isIntersecting && !reduced && !v.closest('[hidden]')) { if (v.preload === 'none') v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
}), { threshold: .2 });
const pio = io(es => es.forEach(en => { if (en.isIntersecting) { en.target.poster = en.target.dataset.poster; en.target.removeAttribute('data-poster'); pio.unobserve(en.target); } }), { rootMargin: '800px 0px' });
function watchVideos(root = document) {
  $$('video[data-poster]', root).forEach(v => pio ? pio.observe(v) : (v.poster = v.dataset.poster));
  $$('video[data-auto]', root).forEach(v => { v.muted = true; vio ? vio.observe(v) : (v.preload = 'auto'); });
}
watchVideos();

/* ---------- Player and sheets (one overlay for videos, forms and the brochure) ---------- */
const ov = $('#ov');
let lastFocus = null;
function openPlayer(m) {
  lastFocus = document.activeElement;
  ov.innerHTML = `<figure class="player${m.wide ? ' wide' : ''}" role="dialog" aria-modal="true" aria-label="${esc(m.car)}"><div class="pbar"><figcaption><b>${esc(m.car)}</b><span>${esc(m.film || '')}</span></figcaption><button class="xbtn" type="button" data-close>Close</button></div><video src="${m.src}" poster="${m.poster}" controls playsinline autoplay ${m.full ? '' : 'loop muted'}></video></figure>`;
  ov.hidden = false; $('[data-close]', ov).focus();
}
const openSheet = html => { lastFocus = document.activeElement; ov.innerHTML = `<div class="sheet" role="dialog" aria-modal="true">${html}</div>`; ov.hidden = false; };
function closeOv() { if (ov.hidden) return; ov.hidden = true; ov.innerHTML = ''; lastFocus?.focus?.({ preventScroll: true }); }
document.addEventListener('click', e => { if (e.target.closest('[data-close]') || e.target === ov) closeOv(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeOv(); closeMenu(); closeMega(); } });

/* ---------- Pebble prompt: "Need premium PPF? Get Pebble." after the visitor scrolls ---------- */
(() => {
  const pp = $('#pp'); if (!pp) return;
  let off = false; try { off = sessionStorage.getItem('troro-pp-off') === '1'; } catch (_) {}
  if (off) return;
  const show = () => {
    if (scrollY < innerHeight * .6) return;
    removeEventListener('scroll', show);
    pp.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => pp.classList.add('show')));
  };
  addEventListener('scroll', show, { passive: true });
  $('.pp-x', pp).addEventListener('click', () => { pp.classList.remove('show'); setTimeout(() => { pp.hidden = true; }, 500); try { sessionStorage.setItem('troro-pp-off', '1'); } catch (_) {} });
})();

/* ---------- Forms ----------
   Where submissions go is set by "forms.endpoint" in site.config.json:
     ""         preview mode: nothing is sent, the visitor sees the thank-you message
     "netlify"  Netlify Forms (see the Netlify dashboard under Forms)
     a URL      each form is POSTed there as JSON, for example to your CRM */
async function sendForm(name, fields) {
  const ep = document.body.dataset.forms || '';
  const payload = { form: name, ...fields, page: location.pathname, sentAt: new Date().toISOString() };
  if (!ep) { console.info('Form preview, nothing sent:', payload); return true; }
  try {
    const r = ep === 'netlify'
      ? await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ 'form-name': name, ...fields }).toString() })
      : await fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    return r.ok;
  } catch (_) { return false; }
}
const formFields = form => Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v).trim()]));
const mobileOk = v => String(v).replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '').length === 10;
