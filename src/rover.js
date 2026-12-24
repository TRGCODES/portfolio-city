import * as THREE from 'three';
import { mat, box, cyl, add, live, bake, damp, clamp } from './kit.js';
import { solids, HALF, onRoad } from './world.js';
const K = .0142;
export async function makeRover() {
  const g = new THREE.Group(), body = live(new THREE.Group()); g.add(body); body.position.y = .42;
  try { // the real ARROW Lite chassis, from the STL that was 3D printed
    const b = await (await fetch('/chassis.bin')).arrayBuffer(), [nv, ni] = new Uint32Array(b, 0, 2), v = new Int16Array(b, 8, nv * 3), ix = new Uint16Array(b.slice(8 + nv * 6, 8 + nv * 6 + ni * 2)), p = new Float32Array(nv * 3);
    for (let i = 0; i < nv; i++) { p[i * 3] = -v[i * 3 + 1] / 100 * K; p[i * 3 + 1] = v[i * 3 + 2] / 100 * K; p[i * 3 + 2] = -(v[i * 3] / 100 - 112) * K; }
    let geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(p, 3)); geo.setIndex(new THREE.BufferAttribute(ix, 1)); geo = geo.toNonIndexed(); geo.computeVertexNormals(); add(body, new THREE.Mesh(geo, mat.rescue));
  } catch { box(body, 2.6, .4, 3.1, mat.rescue); }
  const e = new THREE.Group(); body.add(e); box(e, 1, .22, .55, mat.chip, -.55, .12, .1); box(e, .75, .3, 1, mat.steel, .5, .1, .25); box(e, 1.9, .34, .6, mat.white, 0, .1, 1.05); box(e, .5, .12, .5, mat.gold, .75, .5, .35); box(e, .55, .4, .3, mat.graphite, 0, .62, -1.35);
  const lens = cyl(e, .13, .16, mat.glass, 0, 0, 0, .13, 16); lens.rotation.x = Math.PI / 2; lens.position.set(0, .84, -1.55); for (const s of [-1, 1]) { const u = cyl(e, .11, .14, mat.alu, 0, 0, 0, .11, 14); u.rotation.x = Math.PI / 2; u.position.set(s * .22, .3, -1.68); } cyl(e, .025, 1.5, mat.graphite, -.95, .3, 1.2, .02, 6); bake(e);
  const wheels = [[-1.52, -.95], [1.52, -.95], [-1.52, .95], [1.52, .95]].map(([x, z]) => { const w = live(new THREE.Group()); w.position.set(x, .46, z); g.add(w); const t = cyl(w, .46, .38, mat.rubber, 0, -.19, 0, .46, 20); const h = cyl(w, .25, .4, mat.gold, 0, -.2, 0, .25, 8); const q = new THREE.Group(); q.rotation.z = Math.PI / 2; w.add(q); q.add(t, h); for (let i = 0; i < 3; i++) box(q, .5, .42, .07, mat.alu, 0, -.21, 0, i * 1.047); return w; });
  const spot = new THREE.SpotLight('#ffe2ae', 0, 30, .5, .6, 1.2); spot.position.set(0, 1.5, -1.4); spot.target.position.set(0, 0, -12); g.add(spot, spot.target); const lampM = mat.lamp.clone(); lampM.emissiveIntensity = .3; for (const s of [-1, 1]) box(body, .34, .16, .08, lampM, s * .8, .34, -1.6);
  const st = { g, x: 0, z: 50, h: 0, v: 0, yaw: 0, odo: 0, bump: 0, spot, lampM };
  st.step = (dt, thr, str, boost) => {
    const road = onRoad(st.x, st.z), max = (boost ? 25 : 16) * (road ? 1 : .72), want = thr * max * (thr < 0 ? .55 : 1); st.v = damp(st.v, want, Math.abs(want) > Math.abs(st.v) ? 2.6 : 4.2, dt);
    const s = clamp(Math.abs(st.v) / 9, 0, 1); st.yaw = damp(st.yaw, str * (2.5 - .7 * s) * (st.v < -.4 ? -1 : 1), 9, dt); st.h += st.yaw * dt; st.x += Math.sin(st.h) * st.v * dt; st.z -= Math.cos(st.h) * st.v * dt; st.bump *= Math.exp(-6 * dt);
    const R = 1.75; for (const o of solids) { const dx = st.x - o.x, dz = st.z - o.z, cx = clamp(dx, -o.hw, o.hw), cz = clamp(dz, -o.hd, o.hd), ax = dx - cx, az = dz - cz, d = Math.hypot(ax, az); if (d >= R) continue; let nx, nz, pen; if (d > 1e-4) { nx = ax / d; nz = az / d; pen = R - d; } else { const px = o.hw - Math.abs(dx), pz = o.hd - Math.abs(dz); if (px < pz) { nx = Math.sign(dx) || 1; nz = 0; pen = px + R; } else { nx = 0; nz = Math.sign(dz) || 1; pen = pz + R; } } st.x += nx * pen; st.z += nz * pen; const into = -(Math.sin(st.h) * nx - Math.cos(st.h) * nz) * Math.sign(st.v); if (into > .3) { if (Math.abs(st.v) > 6) st.bump = 1; st.v *= Math.exp(-9 * into * dt); } }
    const L = HALF - 3; if (Math.abs(st.x) > L || Math.abs(st.z) > L) { st.x = clamp(st.x, -L, L); st.z = clamp(st.z, -L, L); st.v *= .92; }
    st.odo += Math.abs(st.v) * dt; g.position.set(st.x, 0, st.z); g.rotation.y = -st.h; body.rotation.x = damp(body.rotation.x, (want - st.v) * .006, 8, dt); body.rotation.z = damp(body.rotation.z, st.yaw * s * .035, 8, dt); body.position.y = .42 + (road ? 0 : Math.sin(st.odo * 3.1) * .03 * s) + st.bump * .12;
    wheels.forEach((w, i) => { w.rotation.x -= (st.v + (i % 2 ? -1 : 1) * st.yaw * 1.5) * dt / .46; });
  }; return st;
}
