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
// Many copies of one part in a single draw call
export class Crowd {
  constructor(scene, geo, mat, max, tinted) { this.m = new THREE.InstancedMesh(tinted ? geo.clone() : geo, mat, max); this.m.frustumCulled = false; this.m.receiveShadow = true; this.m.count = 0; this.n = 0; this.max = max; if (tinted) { this.t = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3); this.m.geometry.setAttribute('tint', this.t); } scene.add(this.m); }
  add(mx, c) { if (this.n >= this.max) return; mx.toArray(this.m.instanceMatrix.array, this.n * 16); if (this.t) { this.t.array[this.n * 3] = c.r; this.t.array[this.n * 3 + 1] = c.g; this.t.array[this.n * 3 + 2] = c.b; } this.n++; }
  flush() { this.m.count = this.n; this.m.visible = this.n > 0; if (this.n) { this.m.instanceMatrix.needsUpdate = true; if (this.t) this.t.needsUpdate = true; } this.n = 0; }
}
// Current running through the copper traces: comets along every trace, a wake around the rover and the pulse ring
export function liveBoard(m, flow) { m.onBeforeCompile = s => { Object.assign(s.uniforms, live, { uFlow: { value: flow } }); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vG;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvG=position.xz;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vG;uniform sampler2D uFlow;uniform float uT,uLit;uniform vec2 uRov;uniform vec4 uBeat;').replace('#include <emissivemap_fragment>', `vec3 fl=texture2D(uFlow,vMapUv).rgb;float br=distance(vG,uBeat.xy)-uBeat.z,ring=uBeat.w*exp(-br*br*.35),wash=uBeat.w*(br<0.?exp(br*.16):0.);totalEmissiveRadiance=vec3(.08,.75,1.05)*ring*.55;
    if(fl.g>.03){float ph=fl.r/fl.g*68.,rn=fl.b/fl.g,L=13.+rn*17.,x=fract(uT*(5.+rn*5.)/L-ph/L+rn*7.)*L,comet=exp(-x*1.3)*1.5+exp(-x*.34)*.42,wake=smoothstep(10.,1.5,distance(vG,uRov));vec3 ec=rn<.62?vec3(.1,.78,1.1):rn<.84?vec3(1.05,.6,.14):vec3(1.1,.26,.5);totalEmissiveRadiance+=ec*smoothstep(.05,.8,fl.g)*(comet*(1.+wake)+wake*.5+.05+wash*1.3)*uLit*.62;}`); }; }
