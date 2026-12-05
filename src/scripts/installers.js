/* Installer locator: search any place in India, sort studios by distance, show them on a map.
   Studios come from data/installers.json (edit them in the admin at /admin/).
   Map: Leaflet with OpenStreetMap tiles. Place search: Photon first, Nominatim as a fallback. */
const { studios: DEALERS = [], products: PRODUCTS = [] } = readData();
const RADIUS = 50;
const loc = { origin: null, label: '', film: 'All', sel: null, rows: [] };

function km(a, b) { const R = 6371, rad = Math.PI / 180, dLat = (b[0] - a[0]) * rad, dLng = (b[1] - a[1]) * rad; const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin(dLng / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); }
const mapsUrl = d => 'https://www.google.com/maps/dir/?api=1' + (loc.origin ? `&origin=${loc.origin[0].toFixed(5)},${loc.origin[1].toFixed(5)}` : '') + '&destination=' + encodeURIComponent(d.name + ', ' + d.address);
function cardHTML(d, dist, n) {
  return `<article class="dcard" data-id="${esc(d.id || '')}">
    <header><h2>${n ? `<span class="num">${n}</span>` : ''}${esc(d.name)}</h2>${dist == null ? '' : `<span class="dist">${dist < 10 ? dist.toFixed(1) : Math.round(dist)} km</span>`}</header>
    <p>${esc(d.address)}<br>${esc(d.phone)} &nbsp;/&nbsp; ${esc(d.hours)}</p>
    <div class="prods">${(d.products || []).map(p => `<span>${esc(p)}</span>`).join('')}</div>
    <div class="acts"><button class="tl" type="button" data-quote="${esc(d.id || '')}">Get a quote</button><a class="tl" href="${mapsUrl(d)}" target="_blank" rel="noopener">Get directions</a></div>
  </article>`;
}
$('#pf').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return; loc.film = b.dataset.f; $$('#pf .chip').forEach(c => c.setAttribute('aria-pressed', c === b)); renderLoc(true); });

function renderLoc(fit) {
  const lc = $('#lcount');
  const base = DEALERS.filter(d => d.active !== false && d.lat != null && (loc.film === 'All' || (d.products || []).includes(loc.film)));
  let rows;
  if (loc.origin) {
    const all = base.map(d => ({ d, dist: km(loc.origin, [d.lat, d.lng]) })).sort((a, b) => a.dist - b.dist);
    const near = all.filter(r => r.dist <= RADIUS);
    if (near.length) { rows = near; lc.innerHTML = `<b>${near.length} studio${near.length === 1 ? '' : 's'}</b> within ${RADIUS} km of ${esc(loc.label)}`; }
    else if (all.length) { rows = all.slice(0, 3); lc.innerHTML = `No studio within ${RADIUS} km of ${esc(loc.label)} yet. <b>The nearest ${rows.length === 1 ? 'one' : rows.length}:</b>`; }
    else { rows = []; lc.textContent = 'No studio fits this film yet. Try another film.'; }
  } else {
    rows = base.map(d => ({ d, dist: null })).sort((a, b) => String(a.d.city).localeCompare(String(b.d.city)) || String(a.d.name).localeCompare(String(b.d.name)));
    lc.innerHTML = rows.length ? `<b>${rows.length} studio${rows.length === 1 ? '' : 's'}</b>. Search your area to sort them by distance.` : 'No studio fits this film yet. Try another film.';
  }
  loc.rows = rows;
  $('#list').innerHTML = rows.map((r, i) => cardHTML(r.d, r.dist, i + 1)).join('');
  if (loc.sel) $(`.dcard[data-id="${CSS.escape(loc.sel)}"]`)?.classList.add('sel');
  drawPins(fit !== false);
}

/* ---------- Map ---------- */
let map = null, pinLayer = null, markers = {};
function loadLeaflet() {
  if (window.L) return Promise.resolve();
  return new Promise((res, rej) => {
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'; document.head.appendChild(l);
    const s = document.createElement('script'); s.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s);
  });
}
async function openMap() {
  try { await loadLeaflet(); } catch (_) { $('#map-msg').textContent = "The map couldn't load. The studio list still works."; return; }
  $('#map-msg').hidden = true;
  map = L.map('map', { zoomControl: false, scrollWheelZoom: true, keyboard: true }).setView([20.6, 78.9], 5);
  map.attributionControl.setPrefix('<a href="https://leafletjs.com">Leaflet</a>');
  L.control.zoom({ position: 'bottomright' }).addTo(map);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' }).addTo(map);
  pinLayer = L.layerGroup().addTo(map);
  drawPins(true);
}
function drawPins(fit) {
  if (!map) return;
  pinLayer.clearLayers(); markers = {};
  loc.rows.forEach((r, i) => {
    const mk = L.marker([r.d.lat, r.d.lng], { icon: L.divIcon({ className: '', html: `<span class="pin${loc.sel === r.d.id ? ' sel' : ''}">${i + 1}</span>`, iconSize: [26, 26], iconAnchor: [13, 13] }), title: r.d.name, alt: r.d.name, keyboard: true, riseOnHover: true }).addTo(pinLayer);
    mk.on('click', () => selectStudio(r.d.id, false));
    markers[r.d.id] = mk;
  });
  if (loc.origin) L.marker(loc.origin, { icon: L.divIcon({ className: '', html: '<span class="me"></span>', iconSize: [16, 16], iconAnchor: [8, 8] }), interactive: false, keyboard: false }).addTo(pinLayer);
  if (!fit) return;
  const pts = loc.rows.map(r => [r.d.lat, r.d.lng]); if (loc.origin) pts.unshift(loc.origin);
  if (pts.length === 1) map.setView(pts[0], 12);
  else if (pts.length) map.fitBounds(pts, { padding: [60, 60], maxZoom: 13 });
}
function selectStudio(id, fromCard) {
  loc.sel = id;
  $$('.dcard').forEach(c => c.classList.toggle('sel', c.dataset.id === id));
  Object.entries(markers).forEach(([k, m]) => m.getElement()?.querySelector('.pin')?.classList.toggle('sel', k === id));
  if (fromCard && map && markers[id]) map.flyTo(markers[id].getLatLng(), Math.max(map.getZoom(), 14), { duration: reduced ? 0 : .8 });
  if (!fromCard) $(`.dcard[data-id="${CSS.escape(id)}"]`)?.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
}
$('#list').addEventListener('click', e => { if (e.target.closest('a, button')) return; const c = e.target.closest('.dcard'); if (c) selectStudio(c.dataset.id, true); });

/* ---------- Place search (India only) ---------- */
const lq = $('#lq'), sugg = $('#lsugg');
let gTimer = 0, gSeq = 0, gItems = [], gIdx = -1;
async function nominatim(qs) {
  const r = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=in&limit=6&${qs}`, { headers: { 'Accept-Language': 'en' } });
  if (!r.ok) throw new Error('nominatim');
  return (await r.json()).map(x => { const parts = String(x.display_name).split(', '); return { name: parts[0], sub: parts.slice(1, 4).join(', '), ll: [+x.lat, +x.lon] }; });
}
async function geocode(q) {
  try {
    if (/^\d{6}$/.test(q)) return await nominatim('postalcode=' + q);
    const r = await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}&limit=8&lang=en&bbox=68.1,6.5,97.5,35.7`);
    if (!r.ok) throw new Error('photon');
    const j = await r.json(), seen = new Set();
    const items = (j.features || []).filter(f => String(f.properties.countrycode || '').toUpperCase() === 'IN').map(f => {
      const p = f.properties, name = p.name || p.city || p.county || q;
      const sub = [p.district || p.city || p.county, p.state, p.postcode].filter((x, i, a) => x && x !== name && a.indexOf(x) === i).join(', ');
      return { name, sub, ll: [f.geometry.coordinates[1], f.geometry.coordinates[0]] };
    }).filter(it => { const k = it.name + '|' + it.sub; if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 6);
    return items.length ? items : await nominatim('q=' + encodeURIComponent(q));
  } catch (_) {
    try { return await nominatim('q=' + encodeURIComponent(q)); } catch (__) { return null; }
  }
}
function closeSugg() { sugg.hidden = true; lq.setAttribute('aria-expanded', 'false'); lq.removeAttribute('aria-activedescendant'); gIdx = -1; }
function showSugg(items) {
  gItems = items || []; gIdx = -1;
  if (items === null) sugg.innerHTML = '<li class="msg">Place search is offline right now. Use my location, or pick a studio from the list.</li>';
  else if (!items.length) sugg.innerHTML = '<li class="msg">No places found in India for that. Try a city, an area or a 6-digit PIN code.</li>';
  else sugg.innerHTML = items.map((it, i) => `<li role="option" id="ls-${i}" data-i="${i}" aria-selected="false">${esc(it.name)}${it.sub ? `<span>${esc(it.sub)}</span>` : ''}</li>`).join('');
  sugg.hidden = false; lq.setAttribute('aria-expanded', 'true');
}
function pick(it) {
  if (!it) return;
  loc.origin = it.ll; loc.label = it.name; loc.sel = null;
  lq.value = it.sub ? `${it.name}, ${it.sub.split(', ')[0]}` : it.name;
  $('#lclear').hidden = false; closeSugg(); renderLoc(true);
}
async function search(q) {
  clearTimeout(gTimer); const seq = ++gSeq; const items = await geocode(q);
  if (seq !== gSeq) return;
  if (items && items.length) pick(items[0]); else showSugg(items);
}
lq.addEventListener('input', () => {
  clearTimeout(gTimer); const q = lq.value.trim(); $('#lclear').hidden = !q;
  if (q.length < 2) { closeSugg(); return; }
  const seq = ++gSeq;
  gTimer = setTimeout(async () => { const items = await geocode(q); if (seq === gSeq) showSugg(items); }, 300);
});
lq.addEventListener('keydown', e => {
  const opts = $$('li[role="option"]', sugg); if (sugg.hidden || !opts.length) return;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault(); gIdx = (gIdx + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length;
    opts.forEach((o, i) => o.setAttribute('aria-selected', i === gIdx)); lq.setAttribute('aria-activedescendant', 'ls-' + gIdx); opts[gIdx].scrollIntoView({ block: 'nearest' });
  }
});
sugg.addEventListener('mousedown', e => { const li = e.target.closest('li[data-i]'); if (li) { e.preventDefault(); pick(gItems[+li.dataset.i]); } });
$('#lf').addEventListener('submit', e => {
  e.preventDefault(); const q = lq.value.trim(); if (!q) return;
  if (!sugg.hidden && gItems.length) { pick(gItems[Math.max(0, gIdx)]); return; }
  search(q);
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSugg(); });
lq.addEventListener('blur', () => setTimeout(closeSugg, 150));
$('#lclear').addEventListener('click', () => { lq.value = ''; loc.origin = null; loc.label = ''; loc.sel = null; $('#lclear').hidden = true; closeSugg(); renderLoc(true); lq.focus(); });
function useMyLocation() {
  if (!navigator.geolocation) { toast('Location is not available here. Search your area instead.'); return; }
  const b = $('#lme'); b.disabled = true;
  navigator.geolocation.getCurrentPosition(p => { b.disabled = false; pick({ name: 'your location', sub: '', ll: [p.coords.latitude, p.coords.longitude] }); lq.value = 'Your location'; },
    () => { b.disabled = false; toast('Location is off. Search your area instead.'); }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 });
}
$('#lme').addEventListener('click', useMyLocation);

/* ---------- Quote from one studio ---------- */
function openQuote(id) {
  const d = DEALERS.find(x => x.id === id); if (!d) return;
  openSheet(`<button class="xbtn" type="button" data-close>Close</button>
    <div style="display:grid;gap:8px"><span class="k hot">Get a quote from</span><h2>${esc(d.name)}</h2></div>
    <form class="form" id="qf" novalidate>
      <div class="grid2"><label class="f" for="q-name">Name<input id="q-name" name="name" autocomplete="name"></label><label class="f" for="q-mob">Mobile<input id="q-mob" name="mobile" inputmode="numeric" autocomplete="tel"></label></div>
      <label class="f" for="q-car">Car or bike<input id="q-car" name="vehicle" placeholder="Toyota Fortuner"></label>
      <label class="f" for="q-prod">Interested in<select id="q-prod" name="product">${(d.products || []).map(p => `<option>${esc(p)}</option>`).join('')}</select></label>
      <p class="err" id="qe"></p>
      <div><button class="abtn" type="submit">Send request</button></div>
    </form>`);
  $('#q-name').focus();
  $('#qf').addEventListener('submit', async e => {
    e.preventDefault();
    const f = formFields(e.target);
    if (!f.name || !mobileOk(f.mobile)) { $('#qe').textContent = 'Add your name and a 10-digit mobile number.'; return; }
    if (!await sendForm('studio-quote', { studio: d.name, ...f })) { $('#qe').textContent = "Couldn't send right now. Check your connection and try again."; return; }
    $('.sheet', ov).innerHTML = `<div class="done"><div class="tick">&check;</div><h2>Request sent</h2><p class="lead">${esc(d.name)} will contact you about your quote.</p><button class="xbtn" type="button" data-close>Done</button></div>`;
  });
}
document.addEventListener('click', e => { const q = e.target.closest('[data-quote]'); if (q && q.dataset.quote) openQuote(q.dataset.quote); });

/* ---------- Start: list, map, and any search passed in from the home page (?q=... or ?near=me) ---------- */
renderLoc(false);
openMap();
const params = new URLSearchParams(location.search);
if (params.get('near') === 'me') useMyLocation();
else if (params.get('q')) { lq.value = params.get('q'); $('#lclear').hidden = false; search(params.get('q')); }
