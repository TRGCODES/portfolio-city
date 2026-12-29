import * as THREE from 'three';
import { Crowd } from './kit3d.js';
import { clamp } from './kit.js';
import { solids } from './world.js';
import { surface, inWorld } from './stunts.js';
// Loose objects: cones, crates, barrels and balls that the rover can knock over, push and scatter
const KIND = { cone: { e: [.21, .28, .21], m: .5, r: .3 }, box: { e: [.38, .31, .38], m: 1, r: .42 }, barrel: { e: [.33, .48, .33], m: 1.6, r: .4 }, ball: { e: [.7, .7, .7], m: .6, r: .7, round: 1 } }, TINT = ['#f0553a', '#3f7fd0', '#f0b042', '#38c6c0'].map(c => new THREE.Color(c));
export function makeProps(scene, geo, mat, matT, list, hitFx) {
  const C = { cone: new Crowd(scene, geo.cone, mat, 60), box: new Crowd(scene, geo.crt, mat, 90), barrel: new Crowd(scene, geo.barrel, matT, 60, true), ball: new Crowd(scene, geo.ball, matT, 10, true) }, V = THREE.Vector3, UP = new V(0, 1, 0), ax = new V(), q = new THREE.Quaternion(), M = new THREE.Matrix4(), t = new V(), one = new V(1, 1, 1), GR = 22;
  const P = list.map(([k, x, z, y = 0, ry = 0], i) => { const K = KIND[k], h = new THREE.Quaternion().setFromAxisAngle(UP, ry); return { k, K, p: new V(x, y + K.e[1], z), v: new V(), q: h.clone(), w: new V(), home: { p: new V(x, y + K.e[1], z), q: h }, awake: false, still: 0, away: 0, c: TINT[i % 4] }; });
  const high = o => { if (o.K.round) return o.K.r; const e = o.K.e; let h = 0;[[1, 0, 0], [0, 1, 0], [0, 0, 1]].forEach((a, i) => { h += Math.abs(ax.set(...a).applyQuaternion(o.q).y) * e[i]; }); return h; };
  const kick = (o, vx, vy, vz) => { o.v.x += vx; o.v.y += vy; o.v.z += vz; o.awake = true; o.still = 0; const s = Math.hypot(vx, vz); if (s > .5) o.w.add(ax.set(vz, 0, -vx).multiplyScalar((o.K.round ? 1 : .8) / o.K.r * .55)).add(ax.set(0, (Math.random() - .5) * s * .3, 0)); };
  function step(o, dt) {
    o.v.y -= GR * dt; o.p.addScaledVector(o.v, dt); const w = o.w.length(); if (w > .01) o.q.premultiply(q.setFromAxisAngle(ax.copy(o.w).divideScalar(w), w * dt)).normalize();
    let floor = surface(o.p.x, o.p.z)[0]; for (const b of P) if (b !== o && Math.abs(b.p.x - o.p.x) < o.K.e[0] + b.K.e[0] - .12 && Math.abs(b.p.z - o.p.z) < o.K.e[2] + b.K.e[2] - .12 && o.p.y > b.p.y + .2) floor = Math.max(floor, b.p.y + high(b)); const h = high(o);
    if (o.p.y <= floor + h) { o.p.y = floor + h; const f = o.v.y; if (f < -2.5) { o.v.y = -f * (o.K.round ? .55 : .24); o.w.multiplyScalar(.7); } else o.v.y = 0; const g = Math.exp(-(o.K.round ? .55 : 3.4) * dt); o.v.x *= g; o.v.z *= g; if (o.K.round) { o.w.set(o.v.z / o.K.r, 0, -o.v.x / o.K.r); } else { o.w.multiplyScalar(Math.exp(-4.5 * dt)); // settle on the nearest flat side
        let best = null, by = 0; for (const a of [[1, 0, 0], [0, 1, 0], [0, 0, 1]]) { ax.set(...a).applyQuaternion(o.q); if (Math.abs(ax.y) > Math.abs(by)) { by = ax.y; best = ax.clone(); } } if (o.k === 'cone' && Math.abs(by) > .9 && best) by = ax.set(0, 1, 0).applyQuaternion(o.q).y; best.multiplyScalar(Math.sign(by) || 1); const c = best.clone().cross(UP); o.w.addScaledVector(c, 60 * dt); } }
    const r = o.K.r; for (const s of solids) { const dx = o.p.x - s.x, dz = o.p.z - s.z; if (Math.abs(dx) > s.hw + r || Math.abs(dz) > s.hd + r || o.p.y > 3) continue; const px = s.hw + r - Math.abs(dx), pz = s.hd + r - Math.abs(dz); if (px < pz) { o.p.x += Math.sign(dx) * px; o.v.x = Math.sign(dx) * Math.abs(o.v.x) * .4; } else { o.p.z += Math.sign(dz) * pz; o.v.z = Math.sign(dz) * Math.abs(o.v.z) * .4; } }
    if (!inWorld(o.p.x, o.p.z, .3)) { o.v.x *= -.5; o.v.z *= -.5; o.p.addScaledVector(o.v, dt * 2); }
    if (o.v.lengthSq() < .03 && o.w.lengthSq() < .03) { if ((o.still += dt) > .6) { o.awake = false; o.v.set(0, 0, 0); o.w.set(0, 0, 0); } } else o.still = 0;
  }
  return { casters: Object.values(C).flatMap(c => [c.hi.m, c.lo?.m]).filter(Boolean), list: P, tick(dt, rv) {
    const S = Math.sin(rv.h), Co = Math.cos(rv.h), vx = S * rv.v + Co * rv.s, vz = S * rv.s - Co * rv.v, R = rv.R; let moved = 0;
    for (const o of P) {
      const dx = o.p.x - rv.x, dz = o.p.z - rv.z, d = Math.hypot(dx, dz), far = d > 60; if (d < R + o.K.r && Math.abs(o.p.y - rv.y - .6) < 1.3 && !rv.loop) { const nx = d > .01 ? dx / d : 1, nz = d > .01 ? dz / d : 0, rel = (vx - o.v.x) * nx + (vz - o.v.z) * nz; o.p.x = rv.x + nx * (R + o.K.r); o.p.z = rv.z + nz * (R + o.K.r); if (rel > 0) { const j = rel * 1.45 / (1 + o.K.m * .12); kick(o, nx * j, rel > 3 ? rel * .28 / o.K.m ** .4 : 0, nz * j); rv.v *= 1 - Math.min(.05, o.K.m * .02); if (rel > 5) hitFx(o, rel); } else if (!o.awake) o.awake = true; }
      if (o.awake) { const n = Math.ceil(dt / .017); for (let i = 0; i < n; i++) step(o, dt / n); }
      if (far && (o.p.distanceToSquared(o.home.p) > .1)) { if ((o.away += dt) > 4) { o.p.copy(o.home.p); o.q.copy(o.home.q); o.v.set(0, 0, 0); o.w.set(0, 0, 0); o.awake = false; o.away = 0; } } else o.away = 0;
    }
    for (let i = 0; i < P.length; i++) { const a = P[i]; if (!a.awake) continue; for (let j = 0; j < P.length; j++) { const b = P[j]; if (i === j || (b.awake && j < i)) continue; const dx = b.p.x - a.p.x, dy = b.p.y - a.p.y, dz = b.p.z - a.p.z, r = a.K.r + b.K.r, d2 = dx * dx + dz * dz; if (d2 > r * r || Math.abs(dy) > a.K.e[1] + b.K.e[1] - .08) continue; const d = Math.sqrt(d2) || .01, nx = dx / d, nz = dz / d, pen = r - d, rel = (a.v.x - b.v.x) * nx + (a.v.z - b.v.z) * nz, mt = a.K.m + b.K.m; a.p.x -= nx * pen * .5; a.p.z -= nz * pen * .5; if (rel > .4) { const im = rel * 1.35; kick(b, nx * im * a.K.m / mt, rel > 3 ? rel * .12 : 0, nz * im * a.K.m / mt); a.v.x -= nx * im * b.K.m / mt; a.v.z -= nz * im * b.K.m / mt; } if (pen > .02) { b.p.x += nx * pen * .5; b.p.z += nz * pen * .5; b.awake = true; } } // wake whatever stood on something that moved
      }
    if (this.n = (this.n || 0) + 1, this.n % 6 === 0) for (const o of P) if (!o.awake && o.p.y - high(o) > .1 + surface(o.p.x, o.p.z)[0] && !P.some(b => b !== o && Math.abs(b.p.x - o.p.x) < .7 && Math.abs(b.p.z - o.p.z) < .7 && b.p.y < o.p.y - .2 && b.p.y > o.p.y - 1.3)) o.awake = true;
    for (const o of P) { t.set(0, -o.K.e[1], 0).applyQuaternion(o.q).add(o.p); M.compose(t, o.q, one); C[o.k].add(M, o.c); if (o.awake) moved++; } for (const k in C) C[k].flush(); this.moving = moved;
  } };
}
