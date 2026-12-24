// Temporary Worker "site-uploader": copies the built files from the repo's `site` branch to Cloudflare. Bind DB (the D1 database). Delete it after each release.
import { Buffer } from 'node:buffer';
const REPO = 'https://raw.githubusercontent.com/TRGCODES/portfolio-city/', ACCOUNT = '8d98733bd9bf3fee5ab96f28157c14c2';
const T = { js: 'application/javascript', css: 'text/css', html: 'text/html', svg: 'image/svg+xml', webp: 'image/webp', jpg: 'image/jpeg', woff2: 'font/woff2', bin: 'application/octet-stream', mp4: 'video/mp4', kit: 'application/octet-stream' };
export default { async fetch(req, env) {
  const put = (k, v) => env.DB.prepare('INSERT OR REPLACE INTO deploy(k,v) VALUES(?1,?2)').bind(k, v).run(), get = async k => (await env.DB.prepare('SELECT v FROM deploy WHERE k=?1').bind(k).first())?.v;
  try {
    const u = new URL(req.url), sha = u.searchParams.get('m');
    if (sha) { if (!/^[0-9a-f]{40}$/.test(sha)) throw new Error('sha'); const r = await fetch(REPO + sha + '/_manifest.json'); if (!r.ok) throw new Error('manifest ' + r.status); await put('sha', sha); await put('manifest', await r.text()); return new Response('manifest ok'); }
    const J = JSON.parse(await get('job')), S = await get('sha'), raw = p => fetch(REPO + S + p); let final = J.buckets.length ? '' : J.jwt, n = 0;
    for (const b of J.buckets) { const f = new FormData(); for (const h of b) { const p = J.files[h], r = await raw(p); if (!r.ok) throw new Error(p + ' ' + r.status); f.append(h, new File([Buffer.from(await r.arrayBuffer()).toString('base64')], h, { type: T[p.split('.').pop()] || 'application/octet-stream' }), h); } const x = await fetch(`https://api.cloudflare.com/client/v4/accounts/${ACCOUNT}/workers/assets/upload?base64=true`, { method: 'POST', headers: { Authorization: 'Bearer ' + J.jwt }, body: f }), j = await x.json(); if (!j.success) throw new Error(JSON.stringify(j.errors)); if (j.result?.jwt) final = j.result.jwt; n++; }
    await put('jwt', final); await put('worker', await (await raw('/_worker_source.txt')).text()); await put('headers', await (await raw('/_headers')).text()); return new Response(`ok ${n} buckets, final ${!!final}`);
  } catch (e) { return new Response('fail ' + e.message, { status: 500 }); }
} };
