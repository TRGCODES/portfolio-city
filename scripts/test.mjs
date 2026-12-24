import { plan, ik2, trainForest, traffic, readHand, euro } from '../src/algo.js'; import { signs, steerOf } from '../src/hands.js'; import { rng } from '../src/kit.js'; import assert from 'node:assert';
// planner
const W = 20, b = new Uint8Array(400); for (let y = 0; y < 18; y++) b[y * W + 10] = 1; const r = plan(b, null, W, W, 5 * W + 2, 5 * W + 17); assert(r.path && r.path.every(i => !b[i])); for (let y = 0; y < 20; y++) b[y * W + 10] = 1; assert(!plan(b, null, W, W, 42, 57).path);
// arm: forward kinematics must land on the target
for (const [x, y] of [[5, 3], [8, -2], [4.5, 6]]) { const [p, q] = ik2(x, y, 6, 5.4, -1), X = 6 * Math.cos(p) + 5.4 * Math.cos(p + q), Y = 6 * Math.sin(p) + 5.4 * Math.sin(p + q); assert(Math.hypot(X - x, Y - y) < 1e-6, [x, y, X, Y]); }
// forest
const R = rng(4), X = [], y = []; for (let i = 0; i < 400; i++) { const a = +(R() < .5); X.push(traffic(R, a)); y.push(a); } const f = trainForest(X, y, 25, 4, R); let ok = 0; for (let i = 0; i < 500; i++) { const a = +(R() < .5); ok += +(f(traffic(R, a)) > .5) === a; } console.log('forest accuracy on fresh toy traffic', ok / 500); assert(ok > 440);
// hands: a made-up hand with n fingers up, leaning by a, showing its palm or its back
const mk = (n, a = 0, back = false) => { const P = [], put = (x, y) => P.push([x, y]); put(0, 0); const th = n >= 5 || n === 1.5; [[.05, .05], [.09, .1], [.13, .14], [.18, .17]].forEach(([x, y], i) => th ? put(x, y) : put([.05, .07, .06, .02][i], [.05, .1, .14, .15][i])); [.05, .017, -.017, -.05].forEach((x, i) => { const up = i < Math.min(4, Math.floor(n)); put(x, .17); if (up) { put(x, .23); put(x, .27); put(x, .31); } else { put(x, .21); put(x, .17); put(x, .13); } }); return P.map(([x, y]) => { x = back ? -x : x; const c = Math.cos(a), s = Math.sin(a), X = x * c + y * s, Y = y * c - x * s; return { x: .5 - X, y: .75 - Y / .75, z: 0 }; }); };
for (const n of [0, 1, 2, 3, 4, 5]) for (const back of [false, true]) for (const a of [-.4, 0, .4]) { const h = readHand(mk(n, a, back)); assert.equal(h.count, n, `${n} fingers, lean ${a}, back ${back}, got ${h.count} ${h.fingers.map(v => v.toFixed(2))}`); assert(Math.abs(h.angle - a) < .12, 'lean ' + a + ' read as ' + h.angle); }
{ const s = signs(); let t = 0, o; const show = (l, n = 14) => { for (let i = 0; i < n; i++) o = s(l, t += 33, .033); return o; }; show(mk(5), 30); assert.equal(o.mode, 'drive'); assert(o.dir === 1 && o.count === 5 && o.steer === 0, 'palm drives straight on');
  assert.equal(show(mk(2)).speed, .4, 'two fingers'); assert.equal(show(mk(0)).count, 0, 'fist stops'); assert(show(mk(4, .5)).steer > .6, 'lean right steers right'); assert(show(mk(4, -.5)).steer < -.6, 'lean left steers left'); assert.equal(show(mk(4, 0, true)).dir, -1, 'back of the hand reverses'); assert.equal(show(mk(3)).dir, 1); show(mk(3), 1); s(mk(0), t += 33, .033); assert.equal(s(mk(3), t += 33, .033).count, 3, 'one misread frame changes nothing'); assert.equal(show(null, 5).count, 3, 'a short dropout keeps driving'); assert.equal(show(null, 12).count, 0, 'a lost hand stops'); assert.equal(steerOf(.1), 0); }
console.log('planner, arm, forest and hand checks passed');

// ---------- the drivable world ----------
import { surface, inWorld, RAMPS, LOOP, PADS } from '../src/stunts.js';
assert(inWorld(0, 0) && inWorld(74, 6) && inWorld(110, 6) && !inWorld(74, 30) && !inWorld(150, 6), 'boards and bridges');
for (const r of RAMPS) assert(Math.abs(surface(r.x0 + 1e-6, r.z0 + 1)[0] - r.h0) < .01 && Math.abs(surface(r.x1 - 1e-6, r.z0 + 1)[0] - r.h1) < .01, 'ramp heights');
assert(30 > Math.sqrt(5 * 22 * LOOP.r), 'a boost pad gives enough speed for the loop'); assert(PADS.every(([x, z]) => inWorld(x, z)), 'pads are reachable'); console.log('world checks passed');
