import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export const C = { mask: '#1d5a44', maskDark: '#174a38', trace: '#2b7257', gold: '#d9a441', silk: '#f3f0e2', porcelain: '#e9e2cf', rescue: '#e0562b', steel: '#78949a', graphite: '#24332e' };
const M = (o) => new THREE.MeshStandardMaterial(o);
export const mat = {
  porcelain: M({ color: C.porcelain, roughness: .82 }), white: M({ color: '#f7f3e6', roughness: .7 }),
  rescue: M({ color: C.rescue, roughness: .6 }), gold: M({ color: '#e0aa45', roughness: .3, metalness: .85 }),
  steel: M({ color: C.steel, roughness: .5, metalness: .25 }), graphite: M({ color: C.graphite, roughness: .7 }),
  chip: M({ color: '#2e3a37', roughness: .62 }), green: M({ color: '#2f7a5c', roughness: .75 }),
  alu: M({ color: '#c9ced0', roughness: .35, metalness: .6 }), glass: M({ color: '#33555a', roughness: .18, metalness: .3 }),
  lamp: M({ color: '#ffd68a', emissive: '#ffb23e', emissiveIntensity: 1.1 }), red: M({ color: '#ff6a4a', emissive: '#e23a1a', emissiveIntensity: .9 }),
  go: M({ color: '#8fe0a8', emissive: '#3fbf6d', emissiveIntensity: .8 }), rubber: M({ color: '#1a1f1d', roughness: .95 }),
};
const geoCache = {};
const cached = (k, f) => geoCache[k] || (geoCache[k] = f());
export function box(p, w, h, d, m, x = 0, y = 0, z = 0, ry = 0) { const o = new THREE.Mesh(cached('b', () => new THREE.BoxGeometry(1, 1, 1)), m); o.scale.set(w, h, d); o.position.set(x, y + h / 2, z); o.rotation.y = ry; return add(p, o); }
export function cyl(p, r, h, m, x = 0, y = 0, z = 0, r2 = r, seg = 24) { const o = new THREE.Mesh(new THREE.CylinderGeometry(r2, r, h, seg), m); o.position.set(x, y + h / 2, z); return add(p, o); }
export function add(p, o) { o.castShadow = o.receiveShadow = true; p.add(o); return o; }
export function live(o) { o.userData.live = true; return o; }
// Join everything that never moves into one mesh per material, so phones draw few objects
export function bake(root) {
  root.updateMatrixWorld(true); const inv = root.matrixWorld.clone().invert(), by = new Map(), gone = [];
  (function walk(o) { if (o.userData.live) return; if (o.isMesh && !o.isInstancedMesh) { let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(a)) g.deleteAttribute(a); g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld)); (by.get(o.material) || by.set(o.material, []).get(o.material)).push(g); gone.push(o); } o.children.forEach(walk); })(root);
  gone.forEach(o => o.parent.remove(o));
  for (const [m, gs] of by) add(root, new THREE.Mesh(mergeGeometries(gs), m));
  return root;
}
export function textTex(lines, { w = 512, h = 128, bg = C.graphite, fg = C.silk, size = 60, wdth = 100, weight = 700 } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); }
  g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; lines = [].concat(lines);
  lines.forEach((t, i) => { let s = i ? size * .6 : size; g.font = `${weight} ${s}px "Anybody Variable", sans-serif`; while (g.measureText(t).width > w * .9) { s -= 2; g.font = `${weight} ${s}px "Anybody Variable", sans-serif`; } g.fillText(t, w / 2, h * (i + 1) / (lines.length + 1)); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
export function sign(p, text, w, h, x, y, z, o = {}) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M({ map: textTex(text, { w: 512, h: Math.round(512 * h / w), size: Math.round(512 * h / w * .62), ...o }), roughness: .6, transparent: o.bg === null })); m.position.set(x, y, z); live(m); m.receiveShadow = true; p.add(m); return m; }
export const lerp = (a, b, t) => a + (b - a) * t, damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt)), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
