/* Home page: hero, film row, scroll scene, features, the install wall, the body kit builder and the quote form. */
const DATA = readData();

/* ---------- Hero: the clip plays in full, with lagging slices of the same moment trailing to the right ----------
   Phones get a lighter file. The slices play a small low-bitrate copy and only start once the main clip is playing,
   so the first screen isn't waiting on several videos at once. */
const heroBg = $('#hero-bg'), heroMain = $('#hero-main');
const phone = matchMedia('(max-width: 760px)').matches;
heroMain.src = phone ? heroBg.dataset.srcPhone : heroBg.dataset.src;
heroMain.preload = 'auto';
let echoes = [];
function buildEcho() {
  const W = heroBg.clientWidth || innerWidth, H = heroBg.clientHeight || innerHeight, mob = W <= 760;
  const vw = Math.round(mob ? W * .62 : Math.min(H * 9 / 16 * 1.06, W * .46));
  const n = mob ? 2 : 3;
  // Slices are wide enough that the trail still reaches the right edge at the tightest pointer spread.
  const sw = Math.ceil((W - vw) / (n * .8)) + 2;
  heroBg.style.setProperty('--vw', vw + 'px'); heroBg.style.setProperty('--sw', sw + 'px');
  if (echoes.length === n) return;
  echoes.forEach(e => e.el.remove()); echoes = [];
  for (let i = 0; i < n; i++) {
    const el = document.createElement('div'); el.className = 'echo'; el.style.setProperty('--i', i);
    el.innerHTML = `<video muted playsinline loop preload="none" poster="${heroMain.poster}"></video>`;
    heroBg.appendChild(el); echoes.push({ el, v: el.firstChild, lag: (i + 1) * .18 });
  }
  if (!heroMain.paused) startEchoes();
}
function startEchoes() {
  echoes.forEach(e => { if (!e.v.src) { e.v.muted = true; e.v.src = heroBg.dataset.srcEcho; e.v.preload = 'auto'; } });
  syncEcho(true);
}
function syncEcho(force) {
  const t = heroMain.currentTime, d = heroMain.duration || 12;
  echoes.forEach(e => {
    if (!e.v.src) return;
    const want = (t - e.lag + d) % d;
    if (force || Math.abs(e.v.currentTime - want) > .12) { try { e.v.currentTime = want; } catch (_) {} }
    if (!heroMain.paused && e.v.paused && !reduced) e.v.play().catch(() => {});
    if (heroMain.paused && !e.v.paused) e.v.pause();
  });
}
heroMain.addEventListener('playing', startEchoes, { once: true });
heroMain.addEventListener('playing', () => syncEcho(true));
setInterval(() => { if (scrollY < innerHeight) syncEcho(false); }, 1500);
const heroVisible = () => scrollY < innerHeight;
function heroPlay() {
  if (reduced) { heroMain.pause(); return; }
  if (heroVisible()) heroMain.play().catch(() => {}); else if (!heroMain.paused) { heroMain.pause(); syncEcho(false); }
}
heroMain.muted = true;
heroPlay();
addEventListener('scroll', heroPlay, { passive: true });
// The trail fans out and leans toward the pointer; left alone, it drifts on its own.
const hm = { tx: .5, x: .5, last: 0 };
$('#hero').addEventListener('pointermove', e => { hm.tx = e.clientX / innerWidth; hm.last = performance.now(); }, { passive: true });
addEventListener('deviceorientation', e => { if (e.gamma == null) return; hm.tx = clamp01(.5 + e.gamma / 60); hm.last = performance.now(); });
function heroTick(now) {
  requestAnimationFrame(heroTick);
  if (reduced || !heroVisible()) return;
  const idle = now - hm.last > 2500;
  const gx = idle ? .5 + Math.sin(now / 2600) * .3 : hm.tx;
  hm.x += (gx - hm.x) * .06;
  heroBg.style.setProperty('--spread', (.94 + hm.x * .14).toFixed(4));
  heroBg.style.setProperty('--mx', ((hm.x - .5) * 44).toFixed(1) + 'px');
}
let rsT; addEventListener('resize', () => { clearTimeout(rsT); rsT = setTimeout(buildEcho, 120); });
buildEcho();
requestAnimationFrame(heroTick);

/* ---------- Film row: arrows, mouse drag, and a bar that tracks the position ---------- */
const frow = $('#home-cards'), frowThumb = $('#frow-thumb');
function frowBar() {
  const bar = frowThumb.parentElement.clientWidth, max = frow.scrollWidth - frow.clientWidth;
  const w = Math.max(40, bar * Math.min(1, frow.clientWidth / Math.max(1, frow.scrollWidth)));
  frowThumb.style.width = w + 'px'; frowThumb.style.transform = `translateX(${max > 0 ? frow.scrollLeft / max * (bar - w) : 0}px)`;
}
const frowStep = () => (frow.querySelector('.pcard')?.offsetWidth || 300) + 14;
$('#frow-prev').addEventListener('click', () => frow.scrollBy({ left: -frowStep(), behavior: reduced ? 'auto' : 'smooth' }));
$('#frow-next').addEventListener('click', () => frow.scrollBy({ left: frowStep(), behavior: reduced ? 'auto' : 'smooth' }));
frow.addEventListener('scroll', frowBar, { passive: true });
addEventListener('resize', frowBar);
let fdrag = null;
frow.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.button) return; fdrag = { x: e.clientX, s: frow.scrollLeft, moved: false }; });
addEventListener('pointermove', e => { if (!fdrag) return; const dx = e.clientX - fdrag.x; if (!fdrag.moved && Math.abs(dx) > 5) { fdrag.moved = true; frow.classList.add('drag'); } if (fdrag.moved) frow.scrollLeft = fdrag.s - dx; });
addEventListener('pointerup', () => { if (!fdrag) return; const moved = fdrag.moved; frow.classList.remove('drag'); setTimeout(() => { fdrag = null; }, 0); if (moved) frow.scrollBy({ left: 1 }); });
frow.addEventListener('click', e => { if (fdrag?.moved) { e.preventDefault(); e.stopPropagation(); } }, true);
frow.addEventListener('dragstart', e => e.preventDefault());
requestAnimationFrame(frowBar);

/* ---------- Scroll scene: words light up, the footage grows to full screen, a glass panel rises ---------- */
const sceneEl = $('#scene'), scenePin = $('#scene-pin'), sceneVideo = $('#scene-video'), scenePanel = $('#scene-panel');
const sceneWords = $$('#scene-title span');
function scene() {
  const r = sceneEl.getBoundingClientRect();
  if (r.top > innerHeight * 1.5 || r.bottom < -innerHeight) return;
  if (reduced) { scenePanel.classList.add('live'); return; }
  const p = clamp01(-r.top / Math.max(1, sceneEl.offsetHeight - innerHeight));
  const lit = Math.round(clamp01((p + .04) / .2) * sceneWords.length);
  sceneWords.forEach((w, i) => w.classList.toggle('on', i < lit));
  const g = easeIO(clamp01((p - .18) / .42)), q = clamp01((p - .68) / .16);
  scenePin.style.setProperty('--g', g.toFixed(4)); scenePin.style.setProperty('--q', q.toFixed(3));
  scenePanel.classList.toggle('live', q > .5);
  const inView = r.top < innerHeight && r.bottom > 0 && p > .08;
  if (inView) { if (sceneVideo.paused) { sceneVideo.muted = true; sceneVideo.preload = 'auto'; sceneVideo.play().catch(() => {}); } } else if (!sceneVideo.paused) sceneVideo.pause();
}
let sceneTick = false;
addEventListener('scroll', () => { if (!sceneTick) { sceneTick = true; requestAnimationFrame(() => { sceneTick = false; scene(); }); } }, { passive: true });
scene();

/* ---------- Features: the pinned footage follows the item you're reading ---------- */
const pinVids = $$('#feat-pin video');
if ('IntersectionObserver' in window) {
  const fio = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    const i = +en.target.dataset.i, pinOn = $('#feat-pin').offsetParent !== null;
    $$('.fitem').forEach((f, j) => f.classList.toggle('on', i === j));
    pinVids.forEach((v, j) => { v.classList.toggle('on', i === j); if (i === j && pinOn && !reduced) { v.muted = true; v.preload = 'auto'; v.play().catch(() => {}); } else v.pause(); });
  }), { rootMargin: '-45% 0px -45% 0px' });
  $$('.fitem').forEach(f => fio.observe(f));
  new IntersectionObserver(es => { if (!es[0].isIntersecting) pinVids.forEach(v => v.pause()); }).observe($('.feat'));
}

/* ---------- Fitted across India: filter, load more, play on hover, open in the player ---------- */
let wallF = 'all', wallN = 8;
const tilesAll = $$('#wall .reel');
function renderWall() {
  const list = tilesAll.filter(t => wallF === 'all' || t.dataset.cat === wallF);
  tilesAll.forEach(t => { t.hidden = true; });
  list.slice(0, wallN).forEach(t => { t.hidden = false; });
  $('#wall-more').hidden = wallN >= list.length;
}
$('#wall-chips').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; wallF = b.dataset.f; wallN = 8; $$('#wall-chips .chip').forEach(c => c.setAttribute('aria-pressed', c === b)); renderWall(); });
$('#wall-more').addEventListener('click', () => { wallN += 8; renderWall(); });
if (finePointer) tilesAll.forEach(t => {
  const v = $('video', t);
  t.addEventListener('mouseenter', () => { if (!v.src) v.src = v.dataset.src; v.muted = true; v.play().then(() => t.classList.add('play')).catch(() => {}); });
  t.addEventListener('mouseleave', () => { v.pause(); t.classList.remove('play'); });
});
$('#wall').addEventListener('click', e => { const t = e.target.closest('.reel'); if (t) openPlayer(DATA.gallery[+t.dataset.g]); });
renderWall();

/* ---------- Body kit: pick panels on a car seen from above; work out how much film it takes ---------- */
const ROLL_W = 152, ROLL_L = 1500;
const PANELS = [
  ['bumperR', 'Rear bumper', 'bumperR', [30, 110, 62, 300], [180, 60]], ['boot', 'Boot lid', 'boot', [104, 140, 118, 240], [125, 80]],
  ['quarterL', 'Rear quarter', 'arch', [112, 30, 196, 80], [115, 70]], ['quarterR', 'Rear quarter', 'arch', [112, 410, 196, 80], [115, 70], 1],
  ['doorRL', 'Rear door', 'rect6', [320, 30, 180, 74], [100, 85]], ['doorRR', 'Rear door', 'rect6', [320, 416, 180, 74], [100, 85]],
  ['doorFL', 'Front door', 'rect6', [508, 30, 180, 74], [110, 85]], ['doorFR', 'Front door', 'rect6', [508, 416, 180, 74], [110, 85]],
  ['sillL', 'Side sill', 'rect3', [320, 114, 368, 14], [190, 14]], ['sillR', 'Side sill', 'rect3', [320, 392, 368, 14], [190, 14]],
  ['roof', 'Roof', 'roof', [330, 146, 296, 228], [140, 125]],
  ['pillarL', 'A-pillar', 'pillar', [638, 150, 84, 22], [90, 12]], ['pillarR', 'A-pillar', 'pillar', [638, 348, 84, 22], [90, 12], 1],
  ['mirrorL', 'Mirror', 'pill', [692, 2, 56, 22], [30, 20]], ['mirrorR', 'Mirror', 'pill', [692, 496, 56, 22], [30, 20]],
  ['fenderL', 'Front fender', 'arch', [712, 30, 196, 80], [90, 60]], ['fenderR', 'Front fender', 'arch', [712, 410, 196, 80], [90, 60], 1],
  ['bonnet', 'Bonnet', 'bonnet', [736, 140, 168, 240], [150, 115]],
  ['lampL', 'Headlamp', 'lamp', [916, 118, 62, 52], [55, 25]], ['lampR', 'Headlamp', 'lamp', [916, 350, 62, 52], [55, 25], 1],
  ['bumperF', 'Front bumper', 'bumperF', [916, 176, 76, 168], [185, 60]],
];
const KITS = {
  'Full front': ['bumperF', 'bonnet', 'fenderL', 'fenderR', 'lampL', 'lampR', 'mirrorL', 'mirrorR', 'pillarL', 'pillarR'],
  'High impact': ['bumperF', 'lampL', 'lampR', 'mirrorL', 'mirrorR', 'sillL', 'sillR', 'bumperR'],
  'Full body': PANELS.map(p => p[0]),
};
const BODIES = { Hatchback: .88, Sedan: 1, SUV: 1.12 };
const CUT_FILMS = {
  'AX10': { fill: 'rgba(215,228,238,.18)', sheen: 1 }, 'AX7 Pro': { fill: 'rgba(215,228,238,.2)', sheen: 1 }, 'AX5': { fill: 'rgba(215,228,238,.15)', sheen: .8 },
  'AX3 Matte': { fill: 'rgba(255,255,255,.26)', sheen: 0 }, 'AX6 Black Gloss': { fill: '#070707', sheen: .9 }, 'AX4 Matte Black': { fill: '#2a2a2a', sheen: 0 },
};
const cs = { body: 'SUV', film: 'AX7 Pro', on: new Set(KITS['Full front']) };
const SHAPES = {
  bonnet: [['M', 0, .08], ['Q', 0, 0, .06, 0], ['L', .84, .06], ['Q', 1, .16, 1, .5], ['Q', 1, .84, .84, .94], ['L', .06, 1], ['Q', 0, 1, 0, .92]],
  bumperF: [['M', .3, 0], ['L', .58, .05], ['Q', 1.05, .5, .58, .95], ['L', .3, 1], ['Q', .08, .5, .3, 0]],
  bumperR: [['M', .7, 0], ['L', .42, .05], ['Q', -.05, .5, .42, .95], ['L', .7, 1], ['Q', .92, .5, .7, 0]],
  arch: [['M', 0, .22], ['L', .22, .22], ['Q', .5, -.32, .78, .22], ['L', 1, .22], ['L', 1, 1], ['L', 0, 1]],
  lamp: [['M', 0, 1], ['Q', .22, .06, 1, 0], ['L', 1, .42], ['Q', .52, 1, 0, 1]],
  pillar: [['M', 0, 1], ['L', .2, 0], ['L', 1, 0], ['L', .8, 1]],
  boot: [['M', .22, 0], ['L', 1, 0], ['L', 1, 1], ['L', .22, 1], ['Q', 0, 1, 0, .78], ['L', 0, .22], ['Q', 0, 0, .22, 0]],
};
function shapePath(kind, [x, y, w, h], flip) {
  const rr = r => { r = Math.min(r, w / 2, h / 2); return `M${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h - r}Q${x + w},${y + h} ${x + w - r},${y + h}H${x + r}Q${x},${y + h} ${x},${y + h - r}V${y + r}Q${x},${y} ${x + r},${y}Z`; };
  if (kind === 'rect6') return rr(8); if (kind === 'rect3') return rr(4); if (kind === 'roof') return rr(26); if (kind === 'pill') return rr(h / 2);
  const X = u => (x + u * w).toFixed(1), Y = v => (y + (flip ? 1 - v : v) * h).toFixed(1);
  return SHAPES[kind].map(([c, ...n]) => c + n.map((v, i) => i % 2 ? Y(v) : X(v)).join(' ')).join(' ') + ' Z';
}
// Seen from above with the front at the top: the plan turns a quarter, the labels stay upright.
const ROT = 'translate(0 1000) rotate(-90)';
function drawSheet() {
  $('#cs-svg').innerHTML = `<defs><linearGradient id="cs-sheen" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".46" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".22"/><stop offset=".56" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>` +
    PANELS.map(([id, name, kind, box, , flip]) => {
      const d = shapePath(kind, box, flip), [x, y, w, h] = box, small = w < 70 || h < 30;
      const side = id.endsWith('L') ? ', left' : id.endsWith('R') && id !== 'bumperR' ? ', right' : '';
      return `<g class="pc" data-id="${id}" tabindex="0" role="checkbox" aria-label="${name}${side}" aria-checked="false"><g transform="${ROT}"><path class="body" d="${d}"/><path class="sheen" d="${d}"/><path class="cutline" d="${d}"/></g>${small ? '' : `<text x="${y + h / 2}" y="${1000 - (x + w / 2)}">${name}</text>`}</g>`;
    }).join('');
}
function filmLength(ids) {
  const k = BODIES[cs.body];
  const pcs = PANELS.filter(p => ids.has(p[0])).map(p => { const [a, b] = p[4].map(v => v * k); const h = Math.max(a, b) <= ROLL_W ? Math.max(a, b) : Math.min(a, b); return { h, w: a * b / h }; }).sort((m, n) => n.h - m.h);
  let len = 0, colH = 0, colW = 0;
  for (const p of pcs) { if (colH + p.h > ROLL_W) { len += colW + 2; colH = 0; colW = 0; } colH += p.h + 2; colW = Math.max(colW, p.w); }
  return (len + colW) * 1.1 / 100;
}
let prevOn = new Set();
const bodyWord = b => b === 'SUV' ? 'an SUV' : 'a ' + b.toLowerCase();
// New panels light up front to back, like a plotter working down the roll.
function renderCut(sweep) {
  const film = CUT_FILMS[cs.film], svg = $('#cs-svg');
  svg.style.setProperty('--film-fill', film.fill); svg.style.setProperty('--film-sheen', film.sheen);
  const order = sweep && !reduced ? PANELS.filter(p => cs.on.has(p[0]) && !prevOn.has(p[0])).sort((a, b) => b[3][0] - a[3][0]).map(p => p[0]) : [];
  $$('.pc', svg).forEach(g => {
    const on = cs.on.has(g.dataset.id), k = order.indexOf(g.dataset.id);
    g.style.setProperty('--d', (k > 0 ? k * 45 : 0) + 'ms');
    g.classList.toggle('on', on); g.setAttribute('aria-checked', on);
  });
  prevOn = new Set(cs.on);
  const m = cs.on.size ? filmLength(cs.on) : 0, f = (DATA.films || []).find(x => x.name === cs.film);
  const names = [...new Set(PANELS.filter(p => cs.on.has(p[0])).map(p => p[1].toLowerCase()))];
  $('#cs-m').textContent = m ? m.toFixed(1) : '0';
  $('#cs-roll').style.width = Math.min(100, m * 100 / (ROLL_L / 100)) + '%';
  $('#cs-n').textContent = `${cs.on.size}/${PANELS.length} panels`;
  $('#cs-log').innerHTML = (cs.on.size ? [
    `${cs.on.size} panel${cs.on.size === 1 ? '' : 's'}: ${names.join(', ')}`,
    `${cs.film} on ${bodyWord(cs.body)}, ${f?.yrs ? f.yrs + '-year warranty' : 'ask your installer about warranty'}`,
    m > ROLL_L / 100 ? `about ${m.toFixed(1)} m. That's more than one 1.52 × 15 m roll` : `about ${m.toFixed(1)} m, cut from one 1.52 × 15 m roll`,
  ] : ['no panels yet', 'tap a panel on the car, or pick a kit']).map(l => `<p>${esc(l)}</p>`).join('');
  const kit = Object.entries(KITS).find(([, ids]) => ids.length === cs.on.size && ids.every(i => cs.on.has(i)));
  $$('#cs-kit .chip').forEach(c => c.setAttribute('aria-pressed', !!kit && c.dataset.k === kit[0]));
}
const replay = () => { prevOn = new Set(); $$('#cs-svg .pc').forEach(g => g.classList.remove('on')); void $('#cs-svg').getBoundingClientRect(); renderCut(true); };
const chipRow = (el, items, cur, attr) => { el.innerHTML = items.map(v => `<button type="button" class="chip" data-${attr}="${v}" aria-pressed="${v === cur}">${v}</button>`).join(''); };
chipRow($('#cs-kit'), Object.keys(KITS), 'Full front', 'k');
chipRow($('#cs-body'), Object.keys(BODIES), cs.body, 'b');
chipRow($('#cs-film'), Object.keys(CUT_FILMS), cs.film, 'f');
$('#cs-body').addEventListener('click', e => { const b = e.target.closest('[data-b]'); if (!b) return; cs.body = b.dataset.b; $$('#cs-body .chip').forEach(c => c.setAttribute('aria-pressed', c === b)); renderCut(); });
$('#cs-film').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; cs.film = b.dataset.f; $$('#cs-film .chip').forEach(c => c.setAttribute('aria-pressed', c === b)); replay(); });
$('#cs-kit').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; cs.on = new Set(KITS[b.dataset.k]); replay(); });
$('#cs-clear').addEventListener('click', () => { cs.on.clear(); renderCut(); });
const togglePanel = g => { const id = g.dataset.id; cs.on.has(id) ? cs.on.delete(id) : cs.on.add(id); renderCut(); };
$('#cs-svg').addEventListener('click', e => { const g = e.target.closest('.pc'); if (g) togglePanel(g); });
$('#cs-svg').addEventListener('keydown', e => { const g = e.target.closest('.pc'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); togglePanel(g); } });
$('#cs-quote').addEventListener('click', () => {
  const names = [...new Set(PANELS.filter(p => cs.on.has(p[0])).map(p => p[1]))];
  $('#e-film').value = cs.film;
  $('#e-msg').value = cs.on.size ? `Body kit: ${names.join(', ')}. Body: ${cs.body}. About ${filmLength(cs.on).toFixed(1)} m of ${cs.film}.` : '';
  $('#quote').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  setTimeout(() => $('#e-name').focus({ preventScroll: true }), reduced ? 0 : 600);
});
drawSheet(); renderCut();
// The first time the kit scrolls into view, the plotter runs once.
if ('IntersectionObserver' in window && !reduced) { const kio = new IntersectionObserver(es => { if (es[0].isIntersecting) { kio.disconnect(); replay(); } }, { threshold: .35 }); kio.observe($('#cs-svg')); }

/* ---------- Quote form: a link like /?film=AX10#quote picks the film ---------- */
function presetFilm(name) { if (name && [...$('#e-film').options].some(o => o.value === name)) $('#e-film').value = name; }
presetFilm(new URLSearchParams(location.search).get('film'));
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="/?film="], a[href="/#quote"]'); if (!a) return;
  const u = new URL(a.href, location.href); if (u.pathname !== '/') return;
  e.preventDefault(); presetFilm(u.searchParams.get('film'));
  history.replaceState(null, '', u.search + '#quote');
  $('#quote').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
});
// Arriving at /#quote or /#kit: land on the section again once fonts and images have settled the layout.
if (location.hash === '#quote' || location.hash === '#kit') addEventListener('load', () => $(location.hash)?.scrollIntoView(), { once: true });
$('#est').addEventListener('submit', async e => {
  e.preventDefault();
  const f = formFields(e.target);
  const ok = f.name && mobileOk(f.mobile);
  $('#ee').textContent = ok ? '' : 'Add your name and a 10-digit mobile number.'; if (!ok) return;
  const btn = $('button[type="submit"]', e.target); btn.disabled = true;
  const sent = await sendForm('quote', f); btn.disabled = false;
  if (!sent) { $('#ee').textContent = "Couldn't send right now. Check your connection, or WhatsApp us instead."; return; }
  $('#est').hidden = true; $('#est-done').hidden = false;
});
$('#est-again').addEventListener('click', () => { $('#est').reset(); $('#est').hidden = false; $('#est-done').hidden = true; });
