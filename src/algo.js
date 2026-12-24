// The same ideas used in the real projects, small enough to run in a web page
export function plan(blocked, cost, W, H, s, g, greedy = false) {
  const N = W * H, gs = new Float32Array(N).fill(Infinity), from = new Int32Array(N).fill(-1), done = new Uint8Array(N), heap = [], order = [];
  const h = (i) => Math.hypot(i % W - g % W, (i / W | 0) - (g / W | 0));
  const push = (f, i) => { heap.push([f, i]); let c = heap.length - 1; while (c) { const p = c - 1 >> 1; if (heap[p][0] <= heap[c][0]) break;[heap[p], heap[c]] = [heap[c], heap[p]]; c = p; } };
  const pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let c = 0; for (; ;) { let a = 2 * c + 1; if (a >= heap.length) break; if (a + 1 < heap.length && heap[a + 1][0] < heap[a][0]) a++; if (heap[c][0] <= heap[a][0]) break;[heap[a], heap[c]] = [heap[c], heap[a]]; c = a; } } return t; };
  gs[s] = 0; push(h(s), s);
  while (heap.length) {
    const i = pop()[1]; if (done[i]) continue; done[i] = 1; order.push(i);
    if (i === g) { const path = []; for (let k = g; k >= 0; k = from[k]) path.push(k); return { path: path.reverse(), order }; }
    const x = i % W, y = i / W | 0;
    for (let dx = -1; dx < 2; dx++) for (let dy = -1; dy < 2; dy++) {
      if (!dx && !dy) continue; const a = x + dx, b = y + dy; if (a < 0 || b < 0 || a >= W || b >= H) continue; const n = b * W + a;
      if (blocked[n] || done[n] || (dx && dy && (blocked[y * W + a] || blocked[b * W + x]))) continue;
      const c = gs[i] + Math.hypot(dx, dy) * (cost ? cost[n] : 1); if (c < gs[n]) { gs[n] = c; from[n] = i; push((greedy ? 0 : c) + h(n), n); }
    }
  }
  return { path: null, order };
}
export function ik2(x, y, l1, l2, elbow = 1) { // two-joint arm inverse kinematics
  const r = Math.min(Math.hypot(x, y), (l1 + l2) * .999), k = Math.hypot(x, y) || 1; x *= r / k; y *= r / k;
  const c = Math.max(-1, Math.min(1, (r * r - l1 * l1 - l2 * l2) / (2 * l1 * l2))), b = elbow * Math.acos(c); return [Math.atan2(y, x) - Math.atan2(l2 * Math.sin(b), l1 + l2 * Math.cos(b)), b];
}
export function trainForest(X, y, trees = 25, depth = 4, rnd = Math.random) {
  const F = X[0].length, gini = (a, b) => { const n = a + b; return n ? 1 - (a / n) ** 2 - (b / n) ** 2 : 0; };
  const grow = (idx, d) => {
    const p = idx.reduce((s, i) => s + y[i], 0); if (!d || !p || p === idx.length || idx.length < 4) return p / idx.length;
    let best = null; for (let t = 0; t < 10; t++) { const f = rnd() * F | 0, v = X[idx[rnd() * idx.length | 0]][f]; let a = 0, b = 0, c = 0, e = 0; for (const i of idx) if (X[i][f] <= v) y[i] ? a++ : b++; else y[i] ? c++ : e++; if (!(a + b) || !(c + e)) continue; const g = ((a + b) * gini(a, b) + (c + e) * gini(c, e)) / idx.length; if (!best || g < best.g) best = { g, f, v }; }
    if (!best) return p / idx.length; return { f: best.f, v: best.v, l: grow(idx.filter(i => X[i][best.f] <= best.v), d - 1), r: grow(idx.filter(i => X[i][best.f] > best.v), d - 1) };
  };
  const T = Array.from({ length: trees }, () => grow(X.map(() => rnd() * X.length | 0), depth));
  return (x) => { let s = 0; for (let t of T) { while (typeof t === 'object') t = x[t.f] <= t.v ? t.l : t.r; s += t; } return s / trees; };
}
export function traffic(rnd, attack) { const u = (a, b) => a + rnd() * (b - a), k = rnd() * 3 | 0; // [connections/s, % never completed, ports touched, KB per connection]
  if (!attack) return (k ? [u(1, 26), u(0, 26), 1 + (rnd() * 4 | 0), u(1, 60)] : [u(20, 80), u(8, 58), 1 + (rnd() * 7 | 0), u(.4, 12)]).map(v => +v.toFixed(1));
  return (k === 0 ? [u(40, 160), u(42, 99), 1 + (rnd() * 2 | 0), u(0, 4)] : k === 1 ? [u(10, 50), u(30, 95), 5 + (rnd() * 40 | 0), u(0, 2)] : [u(8, 30), u(24, 70), 1, u(.2, 4)]).map(v => +v.toFixed(1)); }
// Hand landmarks -> drive command. Open palm works like a joystick, fist stops, pinch opens.
export function readHand(l, o = { x: .5, y: .56 }) { // o is where the palm rests
  const d = (a, b) => Math.hypot(l[a].x - l[b].x, l[a].y - l[b].y, (l[a].z || 0) - (l[b].z || 0)), palm = d(0, 9) || 1e-6;
  const fingers = [d(4, 17) / d(2, 17) - .75, ...[[8, 5], [12, 9], [16, 13], [20, 17]].map(([t, m]) => (d(t, 0) / d(m, 0) - 1.05) / .75)].map((v, i) => Math.max(0, Math.min(1, i ? v : v * 1.6)));
  const open = fingers.slice(1).filter(v => v > .45).length, curled = fingers.slice(1).filter(v => v < .3).length, pinch = d(4, 8) / palm < .28 && fingers[2] > .4;
  const cx = 1 - (l[0].x + l[5].x + l[17].x) / 3, cy = (l[0].y + l[5].y + l[17].y) / 3, dz = (v, z) => Math.abs(v) < z ? 0 : Math.sign(v) * (Math.abs(v) - z);
  const pose = pinch ? 'pinch' : curled >= 4 ? 'fist' : open >= 3 ? 'palm' : 'other';
  return { pose, fingers, cx, cy, steer: Math.max(-1, Math.min(1, dz(cx - o.x, .045) / .2)), throttle: Math.max(-1, Math.min(1, dz(o.y - cy, .04) / .13)) };
}
