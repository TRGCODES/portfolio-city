import { plan, ik2, trainForest, traffic, readHand } from '../src/algo.js'; import { rng } from '../src/kit.js'; import assert from 'node:assert';
// planner
const W = 20, b = new Uint8Array(400); for (let y = 0; y < 18; y++) b[y * W + 10] = 1; const r = plan(b, null, W, W, 5 * W + 2, 5 * W + 17); assert(r.path && r.path.every(i => !b[i])); for (let y = 0; y < 20; y++) b[y * W + 10] = 1; assert(!plan(b, null, W, W, 42, 57).path);
// arm: forward kinematics must land on the target
for (const [x, y] of [[5, 3], [8, -2], [4.5, 6]]) { const [p, q] = ik2(x, y, 6, 5.4, -1), X = 6 * Math.cos(p) + 5.4 * Math.cos(p + q), Y = 6 * Math.sin(p) + 5.4 * Math.sin(p + q); assert(Math.hypot(X - x, Y - y) < 1e-6, [x, y, X, Y]); }
// forest
const R = rng(4), X = [], y = []; for (let i = 0; i < 400; i++) { const a = +(R() < .5); X.push(traffic(R, a)); y.push(a); } const f = trainForest(X, y, 25, 4, R); let ok = 0; for (let i = 0; i < 500; i++) { const a = +(R() < .5); ok += +(f(traffic(R, a)) > .5) === a; } console.log('forest accuracy on fresh toy traffic', ok / 500); assert(ok > 440);
// hand: build a fake open palm / fist / pinch
const hand = (curl, cx = .5, cy = .56, pinch) => { const l = [], P = (x, y) => l.push({ x: cx + x, y: cy + y, z: 0 }); P(0, .12); const th = [[-.05, .08], [-.09, .04], [-.12, 0], [-.15, -.03]]; th.forEach(a => P(...a)); [-.06, -.02, .02, .06].forEach(x => { P(x, -.06); if (curl) { P(x, -.09); P(x, -.05); P(x, -.02); } else { P(x, -.12); P(x, -.16); P(x, -.2); } }); if (curl) { l[4] = { x: cx - .03, y: cy - .02, z: 0 }; } if (pinch) l[4] = { x: l[8].x + .01, y: l[8].y + .01, z: 0 }; return l; };
assert.equal(readHand(hand(0)).pose, 'palm'); assert.equal(readHand(hand(1)).pose, 'fist'); assert.equal(readHand(hand(0, .5, .56, 1)).pose, 'pinch'); const up = readHand(hand(0, .5, .3)); assert(up.throttle > .7); const right = readHand(hand(0, .2)); assert(right.steer > .7, 'hand on the image left is the visitor\'s right'); const mid = readHand(hand(0, .5, .62)); assert(Math.abs(mid.throttle) < .35);
console.log('planner, arm, forest and hand checks passed');

// ---------- the drivable world ----------
import { surface, inWorld, RAMPS, LOOP, PADS } from '../src/stunts.js';
assert(inWorld(0, 0) && inWorld(74, 6) && inWorld(110, 6) && !inWorld(74, 30) && !inWorld(150, 6), 'boards and bridges');
for (const r of RAMPS) assert(Math.abs(surface(r.x0 + 1e-6, r.z0 + 1)[0] - r.h0) < .01 && Math.abs(surface(r.x1 - 1e-6, r.z0 + 1)[0] - r.h1) < .01, 'ramp heights');
assert(30 > Math.sqrt(5 * 22 * LOOP.r), 'a boost pad gives enough speed for the loop'); assert(PADS.every(([x, z]) => inWorld(x, z)), 'pads are reachable'); console.log('world checks passed');
