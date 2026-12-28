// Talking to the robots: a name tag over the nearest one, a small chat box, and answers about Rishabh in that robot's own voice
import * as THREE from 'three';
import { personas } from './personas.js';
import { answer, related, ready as quick, critic, READY } from './facts.js'; import { projects } from './content.js';
const ASK = Object.keys(READY), NAMES = projects.map(p => p.name).sort((a, b) => b.length - a.length), split = new RegExp(`(${NAMES.join('|')})`, 'g');
export function makeTalk({ life, rover, cam, api, places, driveTo, open, touch, did, focusCity }) {
  const $ = s => document.querySelector(s), tag = $('#talk'), box = $('#chat'), log = box.querySelector('.log'), form = box.querySelector('form'), field = form.elements.q, send = form.querySelector('button'), ready = box.querySelector('.ready'), P = new THREE.Vector3();
  life.workers.forEach((w, i) => { w.who = personas[i % personas.length]; w.no = i % personas.length; });
  let on = null, tagged = null, from = null, past = [], busy = 0, turnFor = 0; const chats = new Map(); // what was said stays only on this page, per robot
  const far = w => Math.hypot(w.x - rover.x, w.z - rover.z), hex = w => '#' + w.tint.getHexString();
  // an answer is one opening sentence and a short list; the name in front of each colon and project names are bold
  const el = (tag, ...kids) => { const n = document.createElement(tag); n.append(...kids); return n; }, rich = s => s.split(split).map((x, i) => i % 2 ? el('b', x) : x);
  const fill = (d, text) => { let ul = null; for (const l of text.split('\n')) { if (!l.startsWith('- ')) { ul = null; d.append(el('p', ...rich(l))); continue; } if (!ul) d.append(ul = el('ul')); const [, k, v] = /^- ([^:]{2,32}): (.+)$/.exec(l) || [0, '', l.slice(2)]; ul.append(k ? el('li', el('b', k), el('span', v)) : el('li', ...rich(v))); } d.querySelectorAll('p,li').forEach((n, i) => n.style.setProperty('--i', i)); };
  const line = (who, text) => { const d = document.createElement('div'); d.className = who; if (who === 'u') d.textContent = text; else if (who === 'r wait') { d.setAttribute('aria-label', 'Thinking'); d.append(el('i'), el('i'), el('i')); } else fill(d, text); log.append(d); log.scrollTop = log.scrollHeight; return d; };
  const chips = () => { ready.replaceChildren(...ASK.filter(q => !past.some(p => p.q === q)).slice(0, 3).map(q => { const b = document.createElement('button'); b.type = 'button'; b.textContent = q; b.onclick = () => ask(q); return b; })); ready.hidden = !ready.childElementCount; };
  function links(q, a) { const ids = related(q, a); if (!ids.length) return; const r = document.createElement('div'); r.className = 'row go'; for (const id of ids) { const p = places.find(p => p.id === id); if (!p) continue; const b = document.createElement('button'); b.type = 'button'; b.textContent = id === 'contact' ? 'Write to Rishabh' : `Drive me to ${p.name}`; b.onclick = () => { close(false); id === 'contact' ? open(id) : driveTo(id); }; r.append(b); } log.append(r); log.scrollTop = log.scrollHeight; }
  // a request can hang on a weak connection: a second one starts after 3.5 s, and after 6.5 s the built-in answer is used
  const quickest = b => new Promise((ok, no) => { let left = 1, t2; const go = () => api('ask', b).then(ok, () => { if (!--left) no(); }); go(); t2 = setTimeout(() => { left++; go(); }, 3500); setTimeout(() => { clearTimeout(t2); no(); }, 6500); });
  async function ask(q) {
    q = q.trim(); if (busy || q.length < 2 || !on) return; const w = on, mine = ++turnNo; busy = mine; field.value = ''; send.disabled = true; line('u', q); const wait = line('r wait', ''); w.chat = 1; let a; const at = quick(q) || critic(q) && answer(q);
    try { if (at) { await new Promise(r => setTimeout(r, 420)); a = { text: `${w.who.lead} ${at}` }; } else a = await quickest({ q, bot: w.no, past: past.slice(-3).map(p => ({ q: p.q, a: p.a })) }); if (!a.text) throw 0; } catch { a = { text: `${w.who.lead} ${answer(q)}` }; }
    if (busy === mine) { busy = 0; send.disabled = false; } if (on !== w) return; wait.remove(); const said = line('r', a.text); links(q, a.text); past.push({ q, a: a.text }); chips(); log.scrollTop = said.offsetTop - (touch ? 8 : 50); w.chat = 2; clearTimeout(w.hush); w.hush = setTimeout(() => { if (w.chat) w.chat = 1; }, Math.min(9000, 1500 + a.text.length * 45)); if (!touch) field.focus({ preventScroll: true });
  } let turnNo = 0;
  function start(w) {
    if (!w) return; did('robot'); if (on) close(false); on = w; from = { x: rover.x, z: rover.z }; w.chat = 2; w.hush = setTimeout(() => { if (w.chat === 2) w.chat = 1; }, 2500); turnFor = 1.4; busy = 0; send.disabled = false; tag.hidden = true;
    const old = chats.get(w); past = old?.past || []; box.querySelector('h2').textContent = w.who.name; box.style.setProperty('--bot', hex(w)); box.setAttribute('aria-label', `Chat with ${w.who.name}, a robot`); log.replaceChildren(...(old?.nodes || [])); if (!old) line('r', w.who.hi); log.querySelectorAll('.wait').forEach(n => n.remove()); chips(); box.hidden = false; document.body.classList.add('chatting'); log.scrollTop = log.scrollHeight; field.placeholder = 'Ask about Rishabh'; (touch ? box : field).focus({ preventScroll: true });
  }
  function close(back = true) { if (!on) return false; chats.set(on, { past, nodes: [...log.childNodes] }); clearTimeout(on.hush); on.chat = 0; on = null; box.hidden = true; document.body.classList.remove('chatting'); if (back) focusCity(); return true; }
  form.onsubmit = e => { e.preventDefault(); ask(field.value); }; box.querySelector('.x').onclick = () => close(); tag.onclick = () => start(tagged);
  const nearest = () => life.workers.reduce((b, w) => far(w) < far(b) ? w : b);
  return {
    get on() { return on; }, get tagged() { return tagged; }, start, close, nearest, ask,
    // the robot under the pointer, if it is close enough to talk
    pick(ray) { let best = null, d = 1e9; for (const w of life.workers) { const t = ray.distanceToPoint(P.set(w.x, (w.y || 0) + 1.1 * w.k / .66, w.z)), c = P.distanceTo(cam.position); if (t < .75 && far(w) < 16 && c < d) { d = c; best = w; } } return best && [best, d]; },
    // turns the view toward the robot when a chat starts
    aim(dt) { if (!on || turnFor <= 0) return null; turnFor -= dt; return Math.atan2(on.x - rover.x, -(on.z - rover.z)); }, stopAim() { turnFor = 0; },
    step(free) {
      if (on && (Math.hypot(rover.x - from.x, rover.z - from.z) > 8 || on.ko > 0)) close();
      let best = null, bd = 6.5; if (free && !on) for (const w of life.workers) { if (w.ko > 0) continue; const d = far(w) - (w === tagged ? .8 : 0); if (d > bd) continue; P.set(w.x, (w.y || 0) + 2.7 * w.k, w.z).project(cam); if (P.z > 1 || Math.abs(P.x) > .8 || Math.abs(P.y) > .8) continue; bd = d; best = [w, P.x, P.y]; }
      if (!best) { tagged = null; tag.hidden = true; return; } if (best[0] !== tagged) { tagged = best[0]; tag.textContent = `Ask ${tagged.who.name}${touch ? '' : ' (T)'}`; tag.style.setProperty('--bot', hex(tagged)); }
      tag.hidden = false; tag.style.transform = `translate(-50%,-100%) translate(${((best[1] + 1) / 2 * innerWidth).toFixed(1)}px,${((1 - best[2]) / 2 * innerHeight - 6).toFixed(1)}px)`;
    },
  };
}
