/* Pebble page: echo rings trail the pointer; scrolling dives through the logo into the footage;
   the film stack opens when it scrolls into view; brochure pages open full size. */
const PDATA = readData();
const pebHero = $('#peb-hero'), pebPin = $('.peb-pin', pebHero), pebStageEl = $('#peb-stage'), pebText = $('.peb-in', pebHero), pebEchoes = $$('.pe', pebHero);
const HOLE = PDATA.hole;
const pp = { tx: .5, ty: .5, x: .5, y: .5, last: 0 };
let pebGeo = null;
pebHero.addEventListener('pointermove', e => { pp.tx = e.clientX / innerWidth; pp.ty = e.clientY / innerHeight; pp.last = performance.now(); }, { passive: true });
addEventListener('deviceorientation', e => { if (e.gamma == null) return; pp.tx = clamp01(.5 + e.gamma / 50); pp.ty = clamp01(.5 + (e.beta - 40) / 60); pp.last = performance.now(); });
addEventListener('resize', () => { pebGeo = null; });
function pebMeasure() {
  // Where the logo's hole sits with no transform applied, and how far it must grow to cover the screen.
  ['--tx', '--ty', '--s', '--rot', '--v'].forEach(k => pebStageEl.style.removeProperty(k));
  const r = pebStageEl.getBoundingClientRect(), top = pebPin.getBoundingClientRect().top;
  const hx = r.left + r.width * HOLE.x, hy = r.top - top + r.height * HOLE.y;
  const S = Math.hypot(innerWidth, innerHeight) * 1.38 / (r.width * HOLE.min);
  // The footage shrinks inside the logo as it grows, so at full screen it is only enlarged enough to cover the screen.
  pebGeo = { dx: innerWidth / 2 - hx, dy: innerHeight / 2 - hy, S, V: Math.min(1, Math.max(innerWidth / 2 / Math.min(HOLE.x, 1 - HOLE.x), innerHeight / 2 / Math.min(HOLE.y, 1 - HOLE.y)) * 1.03 / (r.width * S)) };
}
function pebTick(now) {
  requestAnimationFrame(pebTick);
  if (reduced) return;
  const box = pebHero.getBoundingClientRect();
  if (box.bottom < 0) return;
  const idle = now - pp.last > 2500;
  const gx = idle ? .5 + Math.sin(now / 2300) * .28 : pp.tx, gy = idle ? .5 + Math.cos(now / 2900) * .22 : pp.ty;
  pp.x += (gx - pp.x) * .07; pp.y += (gy - pp.y) * .07;
  const ox = (pp.x - .5) * 2, oy = (pp.y - .5) * 2;
  if (!pebGeo) pebMeasure();
  const p = clamp01(-box.top / Math.max(1, box.height - innerHeight));
  const t = easeIO(clamp01(p * 1.35)), z = Math.pow(p, 2.1);
  pebStageEl.style.setProperty('--tx', (pebGeo.dx * t).toFixed(1) + 'px');
  pebStageEl.style.setProperty('--ty', (pebGeo.dy * t).toFixed(1) + 'px');
  pebStageEl.style.setProperty('--s', (1 + (pebGeo.S - 1) * z).toFixed(4));
  pebStageEl.style.setProperty('--v', (1 + (pebGeo.V - 1) * z).toFixed(4));
  pebStageEl.style.setProperty('--rot', (ox * 2.2 * (1 - p)).toFixed(2) + 'deg');
  pebText.style.setProperty('--o', clamp01(1 - p * 2.6).toFixed(3));
  pebText.style.setProperty('--ty2', (-p * 90).toFixed(1) + 'px');
  pebPin.style.setProperty('--fo', clamp01(1 - p * 2.2).toFixed(3));
  pebEchoes.forEach((el, i) => {
    const k = i + 1;
    el.style.setProperty('--x', (-ox * 16 * k).toFixed(1) + 'px');
    el.style.setProperty('--y', (-oy * 12 * k).toFixed(1) + 'px');
    el.style.setProperty('--k', (1 + k * .045).toFixed(3));
    el.style.opacity = p > 0 ? String(clamp01(1 - p * 4) * [.6, .34, .16][i]) : '';
  });
}
requestAnimationFrame(pebTick);

/* ---------- Film stack ---------- */
const stk = $('#peb-stack'), pebFg = $('#peb-fg');
if ('IntersectionObserver' in window && !reduced) {
  const stkIO = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { stk.classList.add('open'); stkIO.disconnect(); } }), { threshold: .3 });
  stkIO.observe(stk);
} else stk.classList.add('open');
$$('#peb-layers li').forEach(li => {
  const hl = on => { pebFg.classList.toggle('hl', on); $$('.ly, #peb-layers li', pebFg).forEach(n => n.classList.toggle('on', on && n.dataset.l === li.dataset.l)); };
  li.addEventListener('mouseenter', () => hl(true)); li.addEventListener('mouseleave', () => hl(false));
});

/* ---------- Brochure viewer ---------- */
const PAGES = PDATA.brochure.pages; let pebPg = 1;
function pebPage(i) {
  pebPg = (i + PAGES - 1) % PAGES + 1;
  ov.innerHTML = `<figure class="bview" role="dialog" aria-modal="true" aria-label="Pebble brochure, page ${pebPg} of ${PAGES}">
    <div class="pbar"><figcaption><b>Pebble brochure</b><span>Page ${pebPg} of ${PAGES}</span></figcaption><div class="acts"><a class="xbtn" href="${PDATA.brochure.pdf}" download style="display:inline-flex;align-items:center">PDF</a><button class="xbtn" type="button" data-close>Close</button></div></div>
    <div class="bv-img"><img src="/assets/p/pebble-${pebPg}.webp" alt="Pebble brochure, page ${pebPg}" width="1792" height="2534"><button class="bv-nav prev" type="button" data-pg="-1" aria-label="Previous page"><svg><use href="#chev"/></svg></button><button class="bv-nav next" type="button" data-pg="1" aria-label="Next page"><svg><use href="#chev"/></svg></button></div>
  </figure>`;
}
$('#peb-pages').addEventListener('click', e => {
  const b = e.target.closest('[data-page]'); if (!b) return;
  lastFocus = b; pebPage(+b.dataset.page); ov.hidden = false; $('[data-close]', ov).focus();
});
ov.addEventListener('click', e => { const b = e.target.closest('[data-pg]'); if (!b) return; pebPage(pebPg + +b.dataset.pg); $(`[data-pg="${b.dataset.pg}"]`, ov).focus(); });
document.addEventListener('keydown', e => { if (ov.hidden || !$('.bview', ov) || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return; pebPage(pebPg + (e.key === 'ArrowRight' ? 1 : -1)); });
