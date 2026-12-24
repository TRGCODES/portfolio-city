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
// Hand landmarks -> drive command. q is the height of the picture over its width. "facing" is the turn from index to little finger as seen by the camera: its sign flips when the hand turns over.
// One hand from 21 points: fingers up (0 to 5), lean of the hand in the mirrored picture (right is positive) and which side faces the camera
export function readHand(l, q = .75) {
  const d = (a, b) => Math.hypot(l[a].x - l[b].x, (l[a].y - l[b].y) * q, l[a].z - l[b].z || 0), bend = (a, b, c) => { const u = [l[a].x - l[b].x, (l[a].y - l[b].y) * q, l[a].z - l[b].z || 0], v = [l[c].x - l[b].x, (l[c].y - l[b].y) * q, l[c].z - l[b].z || 0]; return (u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / (Math.hypot(...u) * Math.hypot(...v) || 1e-6); }; // -1 is a straight joint
  const palm = d(0, 9) || 1e-6, fingers = [[8, 6, 5], [12, 10, 9], [16, 14, 13], [20, 18, 17]].map(([t, m, b]) => Math.max(0, Math.min(1, (d(t, 0) / d(m, 0) - .92) / .3 * .6 + Math.max(0, -bend(b, m, t)) * .4)));
  fingers.unshift(Math.max(0, Math.min(1, (d(4, 9) / palm - .5) / .42 * .7 + Math.max(0, -bend(2, 3, 4) - .5) * .6))); const count = fingers.filter((v, i) => v > (i ? .5 : .62)).length;
  const ax = l[5].x - l[0].x, ay = (l[5].y - l[0].y) * q, bx = l[17].x - l[0].x, by = (l[17].y - l[0].y) * q, facing = (ax * by - ay * bx) / (Math.hypot(ax, ay) * Math.hypot(bx, by) || 1e-6) * 1.6;
  const mx = (l[9].x + l[13].x) / 2, my = (l[9].y + l[13].y) / 2; return { fingers, count, facing: Math.max(-1, Math.min(1, facing)), angle: Math.atan2(l[0].x - mx, (l[0].y - my) * q) };
}
// One euro filter: still hands give a steady value, fast hands are followed at once
export function euro(min = 1.3, beta = 7) { let v = null, s = 0; const k = (f, dt) => 1 / (1 + 1 / (2 * Math.PI * f * dt)); return (x, dt) => { if (v === null || dt > .19) { s = 0; return v = x; } s += ((x - v) / dt - s) * k(1, dt); return v += (x - v) * k(min + beta * Math.abs(s), dt); }; }
