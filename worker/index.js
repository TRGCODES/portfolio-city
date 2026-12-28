import { rules, voice, checked, answer, ready, critic } from '../src/facts.js';
import { personas } from '../src/personas.js';
import { places } from '../src/content.js';
// API for the portfolio city. Static files are served by Cloudflare's asset host.
const json = (d, s = 200) => new Response(JSON.stringify(d), { status: s, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const TOP = 'SELECT tag, MIN(ms) ms FROM scores GROUP BY tag ORDER BY ms LIMIT 5';
let memo, memoAt = 0; // public city data, shared by everyone for 5 seconds so a crowd costs one database read
// Names are shown to everyone, so only plain characters pass and rude ones are turned away
const RUDE = /f+u+c+k|sh[i1]t|b[i1]tch|c[u]nt|n[i1]gg|f[a4]g+[o0]t|r[a4]p[e3]|p[o0]rn|wh[o0]re|sl[u]t|d[i1]ck|p[u]ssy|ch[u]t[i1]y|m[a]d[a]rch|bh[e]nch|r[a]nd[i1]\b|n[a4]z[i1]|h[i1]tl[e]r/i, cleanName = v => { const n = String(v || '').normalize('NFKC').replace(/\s+/g, ' ').trim(); return n.length > 1 && n.length < 21 && /^[\p{L}\p{M}\p{N} ._'-]+$/u.test(n) && !RUDE.test(n.replace(/[ ._'-]/g, '')) ? n : ''; };
// Web3Forms keys are public by design: they can only send mail to the address they were made for
let mk; const mailKey = async env => mk ||= (await env.DB.prepare("SELECT value FROM settings WHERE id='mailkey'").first())?.value;
const COLORS = 6, HELLOS = 6;
const today = () => new Date(Date.now() + 198e5).toISOString().slice(0, 10); // the date in India
async function who(req) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(today() + (req.headers.get('cf-connecting-ip') || 'local'))); return [...new Uint8Array(b)].slice(0, 12).map(x => x.toString(16).padStart(2, '0')).join(''); }
async function limited(env, req, kind, max, person) { const id = kind + ':' + (person || await who(req)), hr = Math.floor(Date.now() / 36e5); const r = await env.DB.prepare('INSERT INTO hits(id,hour,n) VALUES(?1,?2,1) ON CONFLICT(id,hour) DO UPDATE SET n=n+1 RETURNING n').bind(id, hr).first(); return r.n > max; }
async function body(req) { if (+(req.headers.get('content-length') || 0) > 12000) return null; const t = await req.text(); if (t.length > 12000) return null; try { const o = JSON.parse(t); return o && typeof o === 'object' ? o : null; } catch { return null; } }
// ---------- the robots' answers ----------
// One call gives the answer in the robot's own voice. Every answer is checked before it is shown (src/facts.js). Nothing a visitor writes is stored or logged:
// answers to first questions stay in memory for an hour, so common ones are instant and cost nothing
const MODEL = '@cf/openai/gpt-oss-20b', ASKS_A_DAY = 210, kept = new Map(); // picked for speed: about 0.6 s an answer. The free share is 10,000 units a day and one question uses about 45
const recall = k => { const e = kept.get(k); return e && Date.now() - e[1] < 36e5 ? e[0] : null; }, keep = (k, v) => { if (kept.size > 400) kept.delete(kept.keys().next().value); kept.set(k, [v, Date.now()]); return v; };
async function think(env, messages) {
  let t; const late = new Promise((_, no) => { t = setTimeout(() => no(new Error('slow')), 6000); });
  try { const r = await Promise.race([env.AI.run(MODEL, { messages, temperature: .3, max_tokens: 420, reasoning_effort: 'low' }), late]), c = r.choices?.[0]; if (c?.finish_reason === 'length') throw new Error('cut off'); const s = checked(c?.message?.content ?? r.response); if (!s) throw new Error('unusable'); return s; } finally { clearTimeout(t); }
}
async function budget(env) { const end = Math.floor(Date.now() / 864e5 + 1) * 24 + 2, r = await env.DB.prepare("INSERT INTO hits(id,hour,n) VALUES('ask-all',?1,1) ON CONFLICT(id,hour) DO UPDATE SET n=n+1 RETURNING n").bind(end).first(); return r.n <= ASKS_A_DAY; }
// A browser's own random ID is only ever stored scrambled. DID lists the only things that can be noted about a visit
const scramble = async id => /^[0-9a-f]{32}$/.test(id) ? [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('visitor' + id)))].slice(0, 16).map(x => x.toString(16).padStart(2, '0')).join('') : '';
const DID = new Set(['enter', 'drive', 'tour', 'hand', 'robot', 'chat', 'trick', 'cell', 'challenge', 'rescue', 'park', 'contact', 'feedback', 'link', 'print', ...places.map(p => 'open:' + p.id)]);
const api = {
  async 'POST /api/ask'(req, env) {
    const b = await body(req), q = String(b?.q || '').replace(/\s+/g, ' ').trim().slice(0, 300), bot = personas[b?.bot]; if (q.length < 2 || !Number.isInteger(b.bot) || !bot) return json({ error: 'Type a question first.' }, 400);
    const past = (Array.isArray(b.past) ? b.past : []).slice(-3).flatMap(p => [{ role: 'user', content: String(p?.q || '').slice(0, 300) }, { role: 'assistant', content: String(p?.a || '').slice(0, 500) }]).filter(m => m.content), key = past.length ? '' : b.bot + '|' + q.toLowerCase().replace(/[^\p{L}\p{N}+#]+/gu, ' ').trim();
    const simple = () => json({ text: `${bot.lead} ${ready(q) || answer(q)}`, ai: false }), old = key && recall(key); if (old) return json({ text: old, ai: true }); if (ready(q) || critic(q)) return simple();
    try {
      if (!env.AI) return simple(); const [many, share] = await Promise.all([limited(env, req, 'ask', 30), budget(env)]); if (many || !share) return simple();
      const text = await think(env, [{ role: 'system', content: rules + '\n\n' + voice(bot) }, ...past, { role: 'user', content: q }]); if (key) keep(key, text); return json({ text, ai: true });
    } catch (e) { console.warn(JSON.stringify({ event: 'ask_plain', error: String(e).slice(0, 200) })); return simple(); }
  },
  async 'GET /api/city'(req, env) { if (memo && Date.now() - memoAt < 5000) return json(memo); const [l, r, s, v] = await env.DB.batch([env.DB.prepare('SELECT id,label,url FROM links ORDER BY pos'), env.DB.prepare('SELECT color,hello FROM robots ORDER BY id DESC LIMIT 60'), env.DB.prepare(TOP), env.DB.prepare("SELECT n FROM counts WHERE id='visits'")]); memo = { links: l.results, robots: r.results, scores: s.results, visits: v.results[0]?.n || 0 }; memoAt = Date.now(); return json(memo); },
  // One visit per browser, page and hour. A browser is known only by a random ID it made itself, stored here scrambled.
  // Without an ID (storage switched off) the scrambled address stands in for the day. The address also caps how fast one connection can add visits
  async 'POST /api/visit'(req, env) {
    const b = await body(req) || {}, page = b.page === 'resume' ? 'resume' : 'city', h = String(b.from || '').toLowerCase().slice(0, 100), is = d => h === d || h.endsWith('.' + d);
    const src = !h ? 'direct' : is('linkedin.com') || is('lnkd.in') || h === 'com.linkedin.android' ? 'linkedin' : is('github.com') ? 'github' : is('instagram.com') ? 'instagram' : /(^|\.)(google|bing|duckduckgo)\./.test(h) ? 'search' : 'other';
    const id = await scramble(b.id); if (id && (await env.DB.prepare('SELECT own FROM browsers WHERE id=?1').bind(id).first())?.own) return json({ ok: true });
    if (await limited(env, req, 'visit-' + page, 1, id) || await limited(env, req, 'visits', 60)) return json({ ok: true });
    const day = today(), end = Math.floor((Date.parse(day) + 864e5 - 198e5) / 36e5) + 2, add = env.DB.prepare('INSERT INTO visits(day,page,src,n) VALUES(?1,?2,?3,1) ON CONFLICT(day,page,src) DO UPDATE SET n=n+1');
    let kind = ''; // set only on this person's first visit of the day
    if (id) { const r = await env.DB.prepare('INSERT INTO browsers(id,first,last,days) VALUES(?1,?2,?2,1) ON CONFLICT(id) DO UPDATE SET last=excluded.last,days=days+1 WHERE last<excluded.last RETURNING days').bind(id, day).first(); if (r) kind = r.days > 1 ? 'back' : 'new'; }
    else if ((await env.DB.prepare('INSERT OR IGNORE INTO hits(id,hour,n) VALUES(?1,?2,1)').bind('day:' + await who(req), end).run()).meta.changes) kind = 'noid';
    const q = [add.bind(day, page, src)]; if (kind) q.push(add.bind(day, 'people', kind)); if (page === 'city') q.push(env.DB.prepare("INSERT INTO counts(id,n) VALUES('visits',1) ON CONFLICT(id) DO UPDATE SET n=n+1")); await env.DB.batch(q); return json({ ok: true });
  },
  // What people use: each thing at most once per browser and day, only for browsers already counted, and never for the owner's
  async 'POST /api/did'(req, env) {
    const b = await body(req), id = await scramble(b?.id), L = [...new Set(Array.isArray(b?.did) ? b.did : [])].filter(k => DID.has(k)); if (!id || !L.length || await limited(env, req, 'did', 120, id)) return json({ ok: true });
    const add = env.DB.prepare('INSERT OR IGNORE INTO did(day,id,what) SELECT ?1,id,?3 FROM browsers WHERE id=?2 AND own=0'), day = today(); await env.DB.batch(L.map(k => add.bind(day, id, k))); return json({ ok: true });
  },
  // The page /me calls this so the owner's own browser stops counting. It also takes back what can be taken back
  async 'POST /api/mine'(req, env) {
    const id = await scramble((await body(req))?.id); if (!id || await limited(env, req, 'mine', 10)) return json({ error: 'Try again in an hour.' }, 429);
    const old = await env.DB.prepare('SELECT first,last,days,own FROM browsers WHERE id=?1').bind(id).first(), less = env.DB.prepare("UPDATE visits SET n=MAX(n-1,0) WHERE day=?1 AND page='people' AND src=?2"), day = today();
    const q = [env.DB.prepare('INSERT INTO browsers(id,first,last,days,own) VALUES(?1,?2,?2,0,1) ON CONFLICT(id) DO UPDATE SET own=1').bind(id, day), env.DB.prepare('DELETE FROM did WHERE id=?1').bind(id)];
    if (old && !old.own) { q.push(less.bind(old.first, 'new')); if (old.days > 1) q.push(less.bind(old.last, 'back')); } await env.DB.batch(q); return json({ ok: true });
  },
  // Only for the owner: needs the key kept in the database
  async 'GET /api/stats'(req, env) {
    if (await limited(env, req, 'stats', 120)) return json({ error: 'Too many tries. Wait an hour.' }, 429);
    const k = (await env.DB.prepare("SELECT value FROM settings WHERE id='statskey'").first())?.value, h = async v => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v))), [a, b] = await Promise.all([h(k || crypto.randomUUID()), h(req.headers.get('x-key') || '')]);
    let d = 0; for (let i = 0; i < 32; i++) d |= a[i] ^ b[i]; if (d) return json({ error: 'This page is private. Open it with your own link.' }, 403);
    const month = new Date(Date.parse(today()) - 30 * 864e5).toISOString().slice(0, 10), [v, p, w, act] = await env.DB.batch([env.DB.prepare('SELECT day,page,src,n FROM visits ORDER BY day'), env.DB.prepare('SELECT COUNT(*) total, COALESCE(SUM(days>1),0) back, COALESCE(SUM(days),0) days FROM browsers WHERE own=0'), env.DB.prepare('SELECT what,COUNT(DISTINCT id) n FROM did WHERE day>?1 GROUP BY what').bind(month), env.DB.prepare("SELECT COUNT(DISTINCT id) n FROM did WHERE day>?1 AND what<>'enter'").bind(month)]);
    return json({ today: today(), rows: v.results, people: p.results[0], did: w.results, active: act.results[0].n });
  },
  async 'POST /api/phone'(req, env) { if (await limited(env, req, 'phone', 5)) return json({ error: 'Too many requests. Try again in an hour.' }, 429); const r = await env.DB.prepare("SELECT value FROM settings WHERE id='phone'").first(); return r ? json({ phone: r.value }) : json({ error: 'No number is listed right now.' }, 404); },
  async 'POST /api/robots'(req, env) { const b = await body(req), c = b?.color, h = b?.hello; if (!Number.isInteger(c) || !Number.isInteger(h) || c < 0 || h < 0 || c >= COLORS || h >= HELLOS) return json({ error: 'Pick a colour and a greeting.' }, 400); if (await limited(env, req, 'robot', 3)) return json({ error: 'You have parked enough robots for now.' }, 429); await env.DB.prepare('INSERT INTO robots(color,hello,at) VALUES(?1,?2,?3)').bind(c, h, Date.now()).run(); memoAt = 0; return json({ ok: true }); },
  async 'POST /api/scores'(req, env) { const b = await body(req), name = cleanName(b?.name), ms = b?.ms; if (!name) return json({ error: 'Use a name of 2 to 20 letters or numbers.' }, 400); if (!Number.isInteger(ms) || ms < 9000 || ms > 36e5) return json({ error: 'That time does not look right.' }, 400); if (await limited(env, req, 'score', 10)) return json({ error: 'Too many scores. Try again in an hour.' }, 429); await env.DB.prepare('INSERT INTO scores(tag,ms,at) VALUES(?1,?2,?3)').bind(name, ms, Date.now()).run(); memoAt = 0; const r = await env.DB.prepare(TOP).all(); return json({ scores: r.results }); },
  // Private: there is no route that reads feedback back, so only the database owner can see it
  async 'POST /api/feedback'(req, env) { const b = await body(req); if (!b) return json({ error: 'That is too long.' }, 400); if (b.website) return json({ ok: true }); const rating = Number.isInteger(b.rating) && b.rating > 0 && b.rating < 6 ? b.rating : null, liked = String(b.liked || '').slice(0, 200), text = String(b.text || '').trim().slice(0, 1500), name = String(b.name || '').replace(/\s+/g, ' ').trim().slice(0, 60); if (!rating && text.length < 2) return json({ error: 'Pick a rating first.' }, 400); if (await limited(env, req, 'feedback', 5)) return json({ error: 'Thanks, that is enough feedback for now. Try again in an hour.' }, 429); await env.DB.prepare('INSERT INTO feedback(name,text,at,rating,liked) VALUES(?1,?2,?3,?4,?5)').bind(name || null, text, Date.now(), rating, liked).run(); return json({ ok: true, key: await mailKey(env) }); },
  async 'POST /api/contact'(req, env, ctx) {
    const b = await body(req); if (!b) return json({ error: 'That message is too long.' }, 400); if (b.website) return json({ ok: true }); // hidden field only bots fill in
    const m = { name: String(b.name || '').trim().slice(0, 80), email: String(b.email || '').trim().slice(0, 160), message: String(b.message || '').trim().slice(0, 4000) }; if (!m.name || !m.message) return json({ error: 'Add your name and a message.' }, 400); if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m.email)) return json({ error: 'Check your email address so he can reply.' }, 400);
    if (await limited(env, req, 'mail', 4)) return json({ error: 'That is enough messages for now. Try again in an hour.' }, 429);
    await env.DB.prepare('INSERT INTO messages(name,email,message,at) VALUES(?1,?2,?3,?4)').bind(m.name, m.email, m.message, Date.now()).run(); return json({ ok: true, key: await mailKey(env) }); // the page then asks Web3Forms to email a copy, because Cloudflare cannot send mail without a custom domain
  },
};
// The same site also lives on GitHub Pages, and only that address may call this API from outside
const MIRROR = 'https://trgcodes.github.io', cors = r => { const n = new Response(r.body, r); n.headers.set('access-control-allow-origin', MIRROR); n.headers.set('vary', 'Origin'); return n; };
async function route(req, env, ctx, u, o) { const f = api[req.method + ' ' + u.pathname]; if (!f) return json({ error: 'Not found' }, 404); if (req.method === 'POST' && o && o !== u.origin && o !== MIRROR) return json({ error: 'Not allowed' }, 403); try { return await f(req, env, ctx); } catch (e) { console.error(JSON.stringify({ event: 'api_error', path: u.pathname, error: String(e) })); return json({ error: 'The city server had a problem. Try again in a minute.' }, 500); } }
export default {
  async fetch(req, env, ctx) {
    const u = new URL(req.url); if (!u.pathname.startsWith('/api/')) return env.ASSETS.fetch(req);
    const o = req.headers.get('origin');
    if (req.method === 'OPTIONS') return o === MIRROR ? new Response(null, { status: 204, headers: { 'access-control-allow-origin': MIRROR, 'access-control-allow-methods': 'GET, POST', 'access-control-allow-headers': 'content-type, x-key', 'access-control-max-age': '86400', vary: 'Origin' } }) : new Response(null, { status: 403 });
    const r = await route(req, env, ctx, u, o); return o === MIRROR ? cors(r) : r;
  },
  async scheduled(e, env) { await env.DB.batch([env.DB.prepare('DELETE FROM hits WHERE hour < ?1').bind(Math.floor(Date.now() / 36e5) - 2), env.DB.prepare('DELETE FROM did WHERE day<?1').bind(new Date(Date.now() - 90 * 864e5).toISOString().slice(0, 10))]); },
};
