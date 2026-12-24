import * as THREE from 'three';
export const see = { value: new THREE.Vector3() }; // rover position in camera space: whatever stands in the way turns see-through
export const live = { uT: { value: 0 }, uRov: { value: new THREE.Vector2(0, 50) }, uBeat: { value: new THREE.Vector4(0, 0, 0, 0) }, uLit: { value: 1 } }; // time, rover on the ground, the pulse ring (x, z, radius, strength), brightness of the live traces
export const glow = { value: .4 }; // how strongly lamps, screens and lit windows shine
// Reads city.kit, the file the Blender script writes: every column is stored as differences so it stays small
export async function loadKit(onProgress) {
  const res = await fetch('/city.kit'); if (!res.ok) throw new Error('city.kit'); const total = +res.headers.get('content-length') || 0; let got = 0;
  const seen = new TransformStream({ transform(c, k) { got += c.byteLength; if (total) onProgress?.(Math.min(1, got / total)); k.enqueue(c); } });
  const buf = await new Response(res.body.pipeThrough(seen).pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), n = new DataView(buf).getUint32(0, true), meta = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), all = new Uint8Array(buf, 4 + n), geo = {};
  const col24 = (o, N, out, stride, at, scale) => { let v = 0; for (let i = 0; i < N; i++) { const z = all[o + i] | all[o + N + i] << 8 | all[o + 2 * N + i] << 16; v += z & 1 ? -(z + 1) / 2 : z / 2; out[i * stride + at] = v * scale; } };
  for (const [name, V, I, off] of meta.parts) {
    let o = off; const pos = new Float32Array(V * 3), nor = new Int8Array(V * 4), kc = new Uint8Array(V * 4), kq = new Uint8Array(V * 4), idx = V > 65535 ? new Uint32Array(I) : new Uint16Array(I); for (let c = 0; c < 3; c++, o += 3 * V) col24(o, V, pos, 3, c, .005);
    for (let c = 0; c < 11; c++, o += V) { const [t, k] = c < 3 ? [nor, c] : c < 7 ? [kc, c - 3] : [kq, c - 7]; let v = 0; for (let i = 0; i < V; i++) { v = v + all[o + i] & 255; t[i * 4 + k] = v; } } col24(o, I, idx, 1, 0, 1);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(nor, 4), 3, 0, true)); g.setAttribute('kc', new THREE.BufferAttribute(kc, 4, true)); g.setAttribute('kq', new THREE.BufferAttribute(kq, 4, true)); g.setIndex(new THREE.BufferAttribute(idx, 1)); g.computeBoundingSphere(); geo[name] = g;
  } return { geo, meta };
}
// One material for the whole city: colour, roughness, metalness, glow and baked shade all come from the vertices
export function cityMaterial(tinted = false, solid = false) { // solid: never fades for the camera, so the graphics card can skip hidden pixels early
  const m = new THREE.MeshStandardMaterial(); m.onBeforeCompile = s => {
    s.uniforms.uGlow = glow; s.uniforms.uSee = see; s.uniforms.uBeat = live.uBeat; s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec4 kc;attribute vec4 kq;varying vec4 vK;varying vec4 vQ;varying vec3 vO;varying vec2 vW;${tinted ? 'attribute vec3 tint;varying vec3 vT;' : ''}`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvK=kc;vQ=kq;vO=position;{vec4 wp=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwp=instanceMatrix*wp;\n#endif\nvW=(modelMatrix*wp).xz;}${tinted ? 'vT=tint;' : ''}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform float uGlow;uniform vec3 uSee;uniform vec4 uBeat;varying vec2 vW;varying vec4 vK;varying vec4 vQ;varying vec3 vO;${tinted ? 'varying vec3 vT;' : ''}`)
      .replace('#include <color_fragment>', `${tinted || solid ? '' : 'if(uSee.z<0.){vec3 sp=-vViewPosition;float sk=dot(sp,uSee)/dot(uSee,uSee);if(sk<.86&&vO.y>.7){float sr=length(sp-uSee*sk)/(.7+1.9*max(sk,0.));float sb=fract(52.98*fract(dot(floor(gl_FragCoord.xy),vec2(.0671,.00584))))*.9+.05;if(smoothstep(.75,1.25,sr)<sb)discard;}}'}vec3 kcol=vK.rgb*vK.rgb;${tinted ? 'kcol=mix(kcol,vT,step(.5,vQ.w));' : ''} float wear=sin(vO.x*3.7+sin(vO.z*2.9))*sin(vO.y*3.1+sin(vO.x*1.7))*sin(vO.z*3.3+vO.y*1.3); diffuseColor.rgb=kcol*(1.+wear*.05);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=clamp(vQ.x+wear*.07,.06,1.);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vQ.y;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance=kcol*vQ.z*3.*uGlow;if(uBeat.w>0.){float br=distance(vW,uBeat.xy)-uBeat.z;totalEmissiveRadiance+=vec3(.1,.8,1.1)*uBeat.w*exp(-br*br*.35)*.75;}')
      .replace('#include <aomap_fragment>', 'float shade=vK.a*1.028;reflectedLight.indirectDiffuse*=shade;reflectedLight.indirectSpecular*=mix(.45,1.,shade);reflectedLight.directDiffuse*=mix(.62,1.,shade);');
  }; m.customProgramCacheKey = () => 'city' + tinted + solid; return m;
}
// A lighter copy for things far away: nearby corners that face the same way and share a colour become one. It reuses the same vertices, only the triangle list is new
const lightCache = new Map();
export function lighter(g, cell) {
  const id = g.uuid + cell; if (lightCache.has(id)) return lightCache.get(id);
  const P = g.attributes.position.array, N = g.attributes.normal, K = g.attributes.kc.array, I = g.index.array, V = P.length / 3, rep = new Uint32Array(V), seen = new Map();
  for (let i = 0; i < V; i++) { const x = N.getX(i), y = N.getY(i), z = N.getZ(i), ax = Math.abs(x), ay = Math.abs(y), az = Math.abs(z), f = ax > ay && ax > az ? (x > 0 ? 0 : 1) : ay > az ? (y > 0 ? 2 : 3) : z > 0 ? 4 : 5, k = ((((Math.round(P[i * 3] / cell) + 4096) * 8192 + Math.round(P[i * 3 + 1] / cell) + 4096) * 8192 + Math.round(P[i * 3 + 2] / cell) + 4096) * 8 + f) * 512 + (K[i * 4] >> 5) * 64 + (K[i * 4 + 1] >> 5) * 8 + (K[i * 4 + 2] >> 5), o = seen.get(k); if (o === undefined) { seen.set(k, i); rep[i] = i; } else rep[i] = o; }
  const out = []; for (let i = 0; i < I.length; i += 3) { const a = rep[I[i]], b = rep[I[i + 1]], c = rep[I[i + 2]]; if (a !== b && b !== c && a !== c) out.push(a, b, c); }
  const q = new THREE.BufferGeometry(); for (const n in g.attributes) q.setAttribute(n, g.attributes[n]); q.setIndex(new THREE.BufferAttribute(I instanceof Uint32Array ? new Uint32Array(out) : new Uint16Array(out), 1)); q.boundingSphere = g.boundingSphere; lightCache.set(id, q); return q;
}
export const eye = { x: 0, y: 0, z: 0, near: 30 }; // where the camera is, and how far full detail reaches
// Many copies of one part in a single draw call
export class Crowd {
  constructor(scene, geo, mat, max, tinted) {
    const make = g => { const o = { m: new THREE.InstancedMesh(tinted ? g.clone() : g, mat, max), n: 0 }; o.m.frustumCulled = false; o.m.receiveShadow = true; o.m.count = 0; if (tinted) { o.t = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3); o.m.geometry.setAttribute('tint', o.t); } scene.add(o.m); return o; };
    this.max = max; this.hi = make(geo); const low = geo.attributes.kc && geo.index.count > 600 ? lighter(geo, .07) : null; this.lo = low && low.index.count < geo.index.count * .7 ? make(low) : null; this.m = this.hi.m;
  }
  add(mx, c) { const e = mx.elements, o = this.lo && Math.hypot(e[12] - eye.x, e[13] - eye.y, e[14] - eye.z) > eye.near ? this.lo : this.hi; if (o.n >= this.max) return; mx.toArray(o.m.instanceMatrix.array, o.n * 16); if (o.t) { o.t.array[o.n * 3] = c.r; o.t.array[o.n * 3 + 1] = c.g; o.t.array[o.n * 3 + 2] = c.b; } o.n++; }
  flush() { for (const o of [this.hi, this.lo]) { if (!o) continue; o.m.count = o.n; o.m.visible = o.n > 0; if (o.n) { o.m.instanceMatrix.needsUpdate = true; if (o.t) o.t.needsUpdate = true; } o.n = 0; } }
}
// Current running through the copper traces: comets along every trace, a wake around the rover and the pulse ring
export function liveBoard(m, flow) { m.onBeforeCompile = s => { Object.assign(s.uniforms, live, { uFlow: { value: flow } }); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vG;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvG=position.xz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vG;uniform sampler2D uFlow;uniform float uT,uLit;uniform vec2 uRov;uniform vec4 uBeat;').replace('#include <emissivemap_fragment>', `vec3 fl=texture2D(uFlow,vMapUv).rgb;float br=distance(vG,uBeat.xy)-uBeat.z,ring=uBeat.w*exp(-br*br*.35),wash=uBeat.w*(br<0.?exp(br*.16):0.);totalEmissiveRadiance=vec3(.08,.75,1.05)*ring*.55;
    if(fl.g>.03){float ph=fl.r/fl.g*68.,rn=fl.b/fl.g,L=13.+rn*17.,x=fract(uT*(5.+rn*5.)/L-ph/L+rn*7.)*L,comet=exp(-x*1.3)*1.5+exp(-x*.34)*.42,wake=smoothstep(10.,1.5,distance(vG,uRov));vec3 ec=rn<.62?vec3(.1,.78,1.1):rn<.84?vec3(1.05,.6,.14):vec3(1.1,.26,.5);totalEmissiveRadiance+=ec*smoothstep(.05,.8,fl.g)*(comet*(1.+wake)+wake*.5+.05+wash*1.3)*uLit*.62;}`); }; }
