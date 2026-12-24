import * as THREE from 'three';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { box, cyl, add, live, damp, clamp } from './kit.js';
import { solids, HALF, onRoad } from './world.js';
const K = .0295, M = (o) => new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, ...o });
// GESTRO v1.2: the same parts that go to the 3D printer, black shell and red visor
export async function makeRover() {
  const g = new THREE.Group(), body = live(new THREE.Group()); g.add(body);
  const lampM = M({ color: '#e02c2c', emissive: '#ff1e12', emissiveIntensity: .35, roughness: .35 }), skin = { shell: M({ color: '#262a31', roughness: .42 }), base: M({ color: '#1b1e23', roughness: .6 }), visor: lampM, laser: M({ color: '#3b4a8c', roughness: .5 }), wheelL: M({ color: '#d9d4c4', roughness: .7 }), wheelR: M({ color: '#d9d4c4', roughness: .7 }) }, wheels = [];
  try {
    const b = await (await fetch('/gestro.bin')).arrayBuffer(), n = new DataView(b).getUint32(0, true), parts = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), base = 4 + n;
    for (const q of parts) { const v = new Int16Array(b, base + q.off, q.v * 3), ix = new Uint16Array(b, base + q.off + q.v * 6, q.i), w = q.name.startsWith('wheel'), cx = w ? (q.name === 'wheelL' ? -37 : 37) : 0, cz = w ? 16 : 0, p = new Float32Array(q.v * 3);
      for (let i = 0; i < q.v; i++) { p[i * 3] = (v[i * 3] / 200 - cx) * K; p[i * 3 + 1] = (v[i * 3 + 2] / 200 - cz) * K; p[i * 3 + 2] = -v[i * 3 + 1] / 200 * K; }
      let geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(p, 3)); geo.setIndex(new THREE.BufferAttribute(ix, 1)); geo = toCreasedNormals(geo, .6); const m = new THREE.Mesh(geo, skin[q.name]);
      if (w) { const a = live(new THREE.Group()); a.position.set(cx * K, cz * K, 0); add(a, m); g.add(a); wheels.push(a); } else add(body, m); }
  } catch { cyl(body, 1.6, 1.7, skin.shell, 0, .3); box(body, 2.2, .5, .3, lampM, 0, 1.2, -1.45); }
  const spot = new THREE.SpotLight('#ffe2ae', 0, 30, .5, .6, 1.2); spot.position.set(0, 1.45, -1.5); spot.target.position.set(0, 0, -12); g.add(spot, spot.target); 
  const sh = new THREE.Shape([[0, .62], [.62, -.3], [0, -.02], [-.62, -.3]].map(p => new THREE.Vector2(...p))), arrow = new THREE.Mesh(new THREE.ShapeGeometry(sh).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#e8321f' })); arrow.position.set(0, .07, -6.8); arrow.scale.setScalar(1.5); g.add(arrow);
  const st = { g, x: 0, z: 50, h: 0, v: 0, yaw: 0, odo: 0, bump: 0, spot, lampM };
  st.step = (dt, thr, str, boost) => {
    const road = onRoad(st.x, st.z), max = (boost ? 25 : 16) * (road ? 1 : .72), want = thr * max * (thr < 0 ? .55 : 1); st.v = damp(st.v, want, Math.abs(want) > Math.abs(st.v) ? 2.6 : 4.2, dt);
    const s = clamp(Math.abs(st.v) / 9, 0, 1); st.yaw = damp(st.yaw, str * (2.5 - .7 * s) * (st.v < -.4 ? -1 : 1), 9, dt); st.h += st.yaw * dt; st.x += Math.sin(st.h) * st.v * dt; st.z -= Math.cos(st.h) * st.v * dt; st.bump *= Math.exp(-6 * dt);
    const R = 1.75; for (const o of solids) { const dx = st.x - o.x, dz = st.z - o.z, cx = clamp(dx, -o.hw, o.hw), cz = clamp(dz, -o.hd, o.hd), ax = dx - cx, az = dz - cz, d = Math.hypot(ax, az); if (d >= R) continue; let nx, nz, pen; if (d > 1e-4) { nx = ax / d; nz = az / d; pen = R - d; } else { const px = o.hw - Math.abs(dx), pz = o.hd - Math.abs(dz); if (px < pz) { nx = Math.sign(dx) || 1; nz = 0; pen = px + R; } else { nx = 0; nz = Math.sign(dz) || 1; pen = pz + R; } } st.x += nx * pen; st.z += nz * pen; const into = -(Math.sin(st.h) * nx - Math.cos(st.h) * nz) * Math.sign(st.v); if (into > .3) { if (Math.abs(st.v) > 6) st.bump = 1; st.v *= Math.exp(-9 * into * dt); } }
    const L = HALF - 3; if (Math.abs(st.x) > L || Math.abs(st.z) > L) { st.x = clamp(st.x, -L, L); st.z = clamp(st.z, -L, L); st.v *= .92; }
    st.odo += Math.abs(st.v) * dt; g.position.set(st.x, 0, st.z); g.rotation.y = -st.h; body.rotation.x = damp(body.rotation.x, (want - st.v) * .009, 8, dt); body.rotation.z = damp(body.rotation.z, st.yaw * s * .035, 8, dt); body.position.y = (road ? 0 : Math.sin(st.odo * 3.1) * .03 * s) + st.bump * .12;
    wheels.forEach((w, i) => { w.rotation.x -= (st.v + (i ? -1 : 1) * st.yaw * 1.1) * dt / .45; });
  }; return st;
}
