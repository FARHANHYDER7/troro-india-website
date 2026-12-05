/* Dealer page: services chips, the application form and the studio video. */
const DDATA = readData();
$('#dealer-play').addEventListener('click', () => openPlayer(DDATA.reel));
$('#d-svc').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });
$('#df').addEventListener('submit', async e => {
  e.preventDefault();
  const f = formFields(e.target);
  const miss = [['business', 'business name'], ['name', 'contact person'], ['city', 'city']].filter(([k]) => !f[k]).map(x => x[1]);
  if (!mobileOk(f.mobile)) miss.push('a 10-digit mobile number');
  $('#de').textContent = miss.length ? 'Still needed: ' + miss.join(', ') + '.' : ''; if (miss.length) return;
  f.services = $$('#d-svc .chip[aria-pressed="true"]').map(b => b.textContent).join(', ');
  const btn = $('button[type="submit"]', e.target); btn.disabled = true;
  const sent = await sendForm('dealer', f); btn.disabled = false;
  if (!sent) { $('#de').textContent = "Couldn't send right now. Check your connection and try again."; return; }
  $('#df').hidden = true; $('#df-done').hidden = false;
});
