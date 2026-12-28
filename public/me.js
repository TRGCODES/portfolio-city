// The owner opens /me once in each of his browsers. It marks the browser on this address, then does the same on the other one, so his visits are not counted
(async () => {
  const MAIN = 'https://rishabh.trgcodes.workers.dev', COPY = 'https://trgcodes.github.io', here = location.origin, second = new URLSearchParams(location.search).get('first'), $ = s => document.querySelector(s); let kept = false, told = false;
  try { localStorage.setItem('mine', '1'); let id = localStorage.getItem('visitor') || ''; if (!/^[0-9a-f]{32}$/.test(id)) { id = [...crypto.getRandomValues(new Uint8Array(16))].map(x => x.toString(16).padStart(2, '0')).join(''); localStorage.setItem('visitor', id); } kept = localStorage.getItem('mine') === '1';
    told = (await fetch((here === COPY ? MAIN : '') + '/api/mine', { method: 'POST', headers: { 'content-type': 'text/plain' }, body: JSON.stringify({ id }) })).ok; } catch { }
  const good = kept && second !== 'no'; if (!second && (here === MAIN || here === COPY)) { location.replace((here === MAIN ? COPY : MAIN) + '/me?first=' + (kept ? 'ok' : 'no')); return; }
  $('#t').textContent = good ? 'This device is not counted' : 'Could not mark this device'; $('header p').textContent = good ? 'Both addresses will skip your visits from this browser' : 'This browser does not keep data for the site';
  $('#msg').textContent = good ? (told ? 'Done. Do the same once in every other browser you use, such as the one on your phone and the one inside the LinkedIn app.' : 'New visits are skipped. Older visits could not be taken back this time, so open this page again later.') : 'Open this page in a normal window, not a private one.';
})();
