document.getElementById('p').onclick=()=>print();
// Count the visit (see worker/index.js: totals only). The owner's own devices and test browsers are left out
{ let mine, h = ''; try { mine = localStorage.getItem('mine'); } catch { } try { h = new URL(document.referrer).hostname; } catch { }
  if (!mine && !navigator.webdriver) fetch((location.hostname.endsWith('.github.io') ? 'https://rishabh.trgcodes.workers.dev' : '') + '/api/visit', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ page: 'resume', from: h === location.hostname ? '' : h }) }).catch(() => { }); }
