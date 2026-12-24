// Private visit counter page. The key comes after the # in the link, so it never reaches a server log, and is then remembered on this device
const $ = s => document.querySelector(s), API = location.hostname.endsWith('.github.io') ? 'https://rishabh.trgcodes.workers.dev' : '';
const store = { get(k) { try { return localStorage.getItem(k) || ''; } catch { return ''; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { } } };
const NAME = { linkedin: 'LinkedIn', github: 'GitHub', instagram: 'Instagram', search: 'Google or other search', direct: 'Typed, or an app that hides it', other: 'Other websites', unknown: 'Before daily counting began', total: 'Different people, all time', came: 'Came back on another day', new: 'First visit ever', back: 'Seen before', noid: 'Browser blocks the ID', city: '3D city', resume: 'Resume page' };
const nice = (d, y) => new Date(d + 'T00:00Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: y ? 'numeric' : undefined, timeZone: 'UTC' }), plus = (d, n) => new Date(Date.parse(d) + n * 864e5).toISOString().slice(0, 10), say = (n, one, many) => n.toLocaleString('en-IN') + ' ' + (n === 1 ? one : many);
let days = [], rows = [];
function chart(n) {
  let L = n ? days.slice(-n) : days, step = Math.ceil(L.length / 92), G = [];
  for (let i = 0; i < L.length; i += step) { const g = L.slice(i, i + step); G.push({ a: g[0].day, z: g.at(-1).day, v: g.reduce((s, d) => s + d.city + d.resume, 0), p: g.reduce((s, d) => s + d.people, 0) }); }
  $('#ct').textContent = step > 1 ? `Every ${step} days` : 'Each day'; $('#tip').textContent = 'Point at or tap a bar to see its numbers.';
  const W = innerWidth < 640 ? 480 : 920, H = 270, l = 44, b = 34, t = 16, top = Math.max(4, ...G.map(g => g.v)), unit = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1e3, 2e3, 5e3, 1e4, 2e4, 5e4, 1e5].find(u => top / u <= 4) || 1e6, max = Math.ceil(top / unit) * unit, w = (W - l - 12) / Math.max(G.length, 14), y = v => H - b - v / max * (H - b - t);
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Visits over time, highest ${top}">`;
  for (let v = 0; v <= max; v += unit) s += `<line x1="${l}" x2="${W - 12}" y1="${y(v)}" y2="${y(v)}" stroke="#dde1f0"/><text x="${l - 8}" y="${y(v) + 5}" text-anchor="end">${v}</text>`;
  const every = Math.ceil(Math.max(G.length, 14) / (W < 500 ? 4 : 7));
  G.forEach((g, i) => { const x = l + i * w; s += `<g data-i="${i}"><rect class="h" x="${x}" y="${t}" width="${w}" height="${H - t - b}"/><rect class="b" x="${x + w * .12}" y="${y(g.v)}" width="${w * .76}" height="${H - b - y(g.v)}"/></g>`; if ((G.length - 1 - i) % every === 0) s += `<text x="${Math.min(x + w / 2, W - 30)}" y="${H - 11}" text-anchor="middle">${nice(g.a)}</text>`; });
  $('#chart').innerHTML = s + '</svg>'; const tip = e => { const g = G[e.target.closest('g')?.dataset.i]; if (g) $('#tip').textContent = `${nice(g.a, 1)}${g.a === g.z ? '' : ' to ' + nice(g.z, 1)}: ${say(g.v, 'visit', 'visits')}, ${say(g.p, 'person', 'people')}`; }; $('#chart').onpointerover = $('#chart').onclick = tip;
}
const list = (el, o) => { const E = Object.entries(o).filter(e => e[1]).sort((a, b) => b[1] - a[1]), m = E[0]?.[1]; $(el).innerHTML = E.length ? E.map(([k, v]) => `<li><span>${NAME[k] || 'Other'}</span><span>${v.toLocaleString('en-IN')}</span><i style="width:${v / m * 100}%"></i></li>`).join('') : '<li>Nothing yet</li>'; };
async function start() {
  const h = location.hash.slice(1), key = h || store.get('statskey'); if (h) history.replaceState(null, '', location.pathname);
  try {
    if (!key) throw new Error('This page is private. Open it with your own link.');
    const r = await fetch(API + '/api/stats', { headers: { 'x-key': key } }), j = await r.json(); if (!r.ok) throw new Error(j.error); store.set('statskey', key); store.set('mine', '1');
    rows = j.rows.filter(x => x.page !== 'people' || x.src !== 'all'); const P = j.people, nb = { new: 0, back: 0, noid: 0 }; const by = {}, src = {}, pages = { city: 0, resume: 0 }; for (const x of rows) { const d = by[x.day] ||= { city: 0, resume: 0, people: 0, new: 0, back: 0 }; d[x.page] += x.n; if (x.page === 'people') { nb[x.src] += x.n; if (x.src !== 'noid') d[x.src] += x.n; } if (x.page !== 'people') { src[x.src] = (src[x.src] || 0) + x.n; pages[x.page] += x.n; } }
    for (let d = rows[0]?.day || j.today; d <= j.today; d = plus(d, 1)) days.push({ day: d, city: 0, resume: 0, people: 0, new: 0, back: 0, ...by[d] });
    const sum = n => (n ? days.slice(-n) : days).reduce((s, d) => s + d.city + d.resume, 0);
    $('#tiles').innerHTML = [['Today', sum(1), say(days.at(-1).people, 'person', 'people') + (days.at(-1).new ? `, ${days.at(-1).new} new` : '')], ['Last 7 days', sum(7), ''], ['Last 30 days', sum(30), ''], ['All time', sum(0), 'since ' + nice(days[0].day, 1)]].map(([a, v, c]) => `<div><span>${a}</span><b>${v.toLocaleString('en-IN')}</b><small>${c || 'visits'}</small></div>`).join('');
    list('#who', { total: P.total, came: P.back }); list('#nb', nb); list('#src', src); list('#pages', pages); $('#rows').innerHTML = days.slice().reverse().map(d => `<tr><td>${nice(d.day, 1)}</td><td>${d.people}</td><td>${d.new}</td><td>${d.back}</td><td>${d.city}</td><td>${d.resume}</td></tr>`).join('');
    $('#range').onclick = e => { const b = e.target.closest('button'); if (!b) return; for (const x of $('#range').children) x.setAttribute('aria-pressed', x === b); chart(+b.dataset.d); };
    $('#msg').hidden = true; $('#app').hidden = false; chart(30);
  } catch (e) { $('#msg').textContent = e.message === 'Failed to fetch' ? 'The counter did not answer. Check your internet and reload.' : e.message; }
}
start();
