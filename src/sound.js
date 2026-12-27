// Every sound in the city is made here, live, with no files to download: sea, wind, birds, crickets, motor, tyres, jumps, sparks and a quiet tune
import { clamp, damp, lerp } from './kit.js';
export function makeSound() {
  let a, out, lim, wet, noise, L = {}, on = false, T = 0, birds = 3, crick = 1, chord = 0, note = 2, step = 0, bar = 0; const S = { step: 0 };
  const now = () => a.currentTime, G = (v, to = out) => { const g = a.createGain(); g.gain.value = v; g.connect(to); return g; }, F = (type, f, q, to) => { const b = a.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; b.connect(to); return b; }, pan = (p, to = out) => { if (!a.createStereoPanner) return to; const n = a.createStereoPanner(); n.pan.value = clamp(p, -1, 1); n.connect(to); return n; };
  const loop = (type, f, q) => { const g = G(0), b = F(type, f, q, g), s = a.createBufferSource(); s.buffer = noise; s.loop = true; s.connect(b); s.start(0, Math.random() * 2); return { g, b }; }, osc = (type, f, to) => { const o = a.createOscillator(); o.type = type; o.frequency.value = f; o.connect(to); o.start(); return o; };
  function build() {
    a = new AudioContext(); lim = a.createDynamicsCompressor(); lim.threshold.value = -16; lim.ratio.value = 5; lim.connect(a.destination); out = a.createGain(); out.gain.value = 0; out.connect(lim);
    noise = a.createBuffer(1, a.sampleRate * 3, a.sampleRate); { const d = noise.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; b = b * .6 + w * .4; d[i] = b; } }
    const ir = a.createBuffer(2, a.sampleRate * 2.4, a.sampleRate); for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 3.2; } const cv = a.createConvolver(); cv.buffer = ir; cv.connect(G(.55)); wet = a.createGain(); wet.connect(cv); wet.connect(out);
    L.sea = loop('lowpass', 420, .3); L.hiss = loop('bandpass', 2600, .4); L.wind = loop('bandpass', 700, .7); L.skid = loop('bandpass', 1500, 2.2); L.jet = loop('bandpass', 900, .9); L.hum = loop('lowpass', 130, .8);
    // motor: two soft saws and a gear whine through one filter that opens with speed
    L.mg = G(0); L.mf = F('lowpass', 300, 1.2, L.mg); const m1 = G(.5, L.mf), m2 = G(.34, L.mf), m3 = G(.12, L.mg); L.o1 = osc('sawtooth', 48, m1); L.o2 = osc('sawtooth', 48.6, m2); L.o3 = osc('sine', 220, m3); S.a = a;
  }
  const env = (g, t, up, hold, down, v) => { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(.0002, v), t + up); g.gain.setValueAtTime(Math.max(.0002, v), t + up + hold); g.gain.exponentialRampToValueAtTime(.0001, t + up + hold + down); };
  const tone = (f, d, v = .08, type = 'sine', to = out, t = now(), f2 = 0, up = .006) => { const g = a.createGain(), o = a.createOscillator(); g.connect(to); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); env(g, t, up, 0, d, v); o.connect(g); o.start(t); o.stop(t + d + up + .05); }, burst = (type, f, q, d, v, to = out, t = now(), f2 = 0, up = .004) => { const g = a.createGain(), b = F(type, f, q, g), s = a.createBufferSource(); g.connect(to); s.buffer = noise; if (f2) { b.frequency.setValueAtTime(f, t); b.frequency.exponentialRampToValueAtTime(f2, t + d); } env(g, t, up, 0, d, v); s.connect(b); s.start(t, Math.random() * 2); s.stop(t + d + up + .05); };
  const FX = {
    click: () => { tone(1900, .035, .03, 'triangle'); burst('highpass', 3000, .5, .02, .03); },
    jump: () => { tone(170, .22, .13, 'triangle', out, now(), 520); burst('bandpass', 600, 1, .2, .05, out, now(), 2200); },
    land: k => { tone(120, .2, .1 + .18 * k, 'sine', out, now(), 38); burst('lowpass', 420, .5, .16, .12 + .2 * k); },
    bump: k => { tone(190, .12, .14 * k + .05, 'triangle', out, now(), 70); burst('bandpass', 1300, .8, .09, .14 * k + .04); },
    cell: n => { const s = [0, 2, 4, 7, 9, 12, 14, 16][n % 8], f = 523.25 * 2 ** (s / 12), t = now(); tone(f, .5, .11, 'sine', wet, t); tone(f * 2, .35, .05, 'sine', wet, t + .05); tone(f * 1.5, .5, .07, 'triangle', wet, t + .09); },
    win: () => { const t = now(); [0, 4, 7, 12, 16, 19].forEach((s, i) => tone(523.25 * 2 ** (s / 12), .7, .09, 'triangle', wet, t + i * .085)); },
    place: () => { const t = now(); tone(392, .4, .07, 'sine', wet, t); tone(587.3, .6, .07, 'sine', wet, t + .11); },
    spark: v => { const t = now(); for (let i = 0; i < 4; i++) burst('highpass', 3500 + Math.random() * 3000, 1, .02 + Math.random() * .03, .10 * v, out, t + i * .035 + Math.random() * .02); },
    boom: (v, p) => { const t = now(), q = pan(p, wet); burst('lowpass', 260, .4, .9, .34 * v, q, t, 60); tone(80, .5, .2 * v, 'sine', q, t, 34); for (let i = 0; i < 14; i++) burst('highpass', 4200, 1, .03, .03 * v, q, t + .25 + Math.random() * .7); },
    launch: (v, p) => tone(600, .9, .018 * v, 'sine', pan(p), now(), 1900, .05),
    foot: (s, v) => { tone(s ? 150 : 132, .1, .07 + Math.min(.05, v * .005), 'sine', out, now(), 48); burst('bandpass', s ? 1900 : 1650, 3, .03, .02); },
    pad: () => { tone(300, .35, .08, 'sawtooth', wet, now(), 1400); },
  };
  return {
    get on() { return on; }, get end() { return lim; }, set(v) { if (v && !a) { try { build(); } catch { return on = false; } } on = v; if (!a) return; if (v) a.resume(); out.gain.cancelScheduledValues(now()); out.gain.setTargetAtTime(v ? .9 : 0, now(), v ? .5 : .08); if (!v) setTimeout(() => { if (!on) a.suspend(); }, 500); return on; }, hush(v) { if (a && on) v ? a.suspend() : a.resume(); },
    play(n, ...p) { if (on && a.state === 'running') FX[n](...p); }, beep(f, d = .12) { if (on && a.state === 'running') tone(f, d + .06, .075, 'sine', wet); },
    // q: speed, throttle, boosting, in the air, sliding, on foot, darkness 0..1, distance to the sea, quiet (a panel is open)
    tick(dt, q) {
      if (!on || a.state !== 'running') return; T += dt; const t = now(), set = (p, v, k = .12) => p.setTargetAtTime(v, t, k), v = Math.abs(q.v), hush = q.quiet ? .35 : 1, near = clamp(1 - q.sea / 34, 0, 1);
      const w = .5 + .5 * Math.sin(T * .55) * Math.sin(T * .23 + 1); set(L.sea.g.gain, (.02 + near * .10) * (.6 + w * .6) * hush, .4); set(L.hiss.g.gain, near * .022 * w * hush, .4); set(L.hum.g.gain, .05 * hush, .5); set(L.wind.g.gain, (clamp(v / 30, 0, 1) ** 1.6 * .10 + (q.air ? .03 : 0)) * hush); set(L.wind.b.frequency, 500 + v * 38);
      const mv = q.bot ? 0 : q.air ? .5 : 1; set(L.mg.gain, q.bot ? 0 : (.012 + clamp(v / 12, 0, 1) * .05 + (q.boost ? .02 : 0)) * hush * (.4 + .6 * mv), .07); const f = 44 + v * 6.2 + (q.air ? 26 : 0) + Math.abs(q.thr) * 5; set(L.o1.frequency, f, .06); set(L.o2.frequency, f * 1.013, .06); set(L.o3.frequency, f * 4.02, .06); set(L.mf.frequency, 240 + v * 62 + (q.boost ? 700 : 0), .08);
      set(L.skid.g.gain, q.slide > 2.6 && !q.air && !q.bot ? clamp((q.slide - 2.2) / 8, 0, 1) * .10 : 0, .05); set(L.skid.b.frequency, 1100 + q.slide * 60); set(L.jet.g.gain, q.boost ? .10 : 0, .09); set(L.jet.b.frequency, 700 + v * 26);
      // birds by day, crickets by night
      if ((birds -= dt) < 0) { birds = 1.2 + Math.random() * 5; if (q.dark < .4) { const p = pan(Math.random() * 1.6 - .8, wet), k = 2 + (Math.random() * 4 | 0), b = 2300 + Math.random() * 1500, gull = Math.random() < near * .7 + .08; for (let i = 0; i < k; i++) gull ? tone(1150 + Math.random() * 120, .28, .012, 'triangle', p, t + i * .36, 760, .04) : tone(b * (1 + Math.random() * .2), .07 + Math.random() * .06, .012, 'sine', p, t + i * (.11 + Math.random() * .05), b * (1.2 + Math.random() * .4), .01); } }
      if ((crick -= dt) < 0) { crick = .55 + Math.random() * .9; if (q.dark > .55) { const p = pan(Math.random() * 1.8 - .9), b = 4100 + Math.random() * 500; for (let i = 0; i < 4; i++) tone(b, .028, .010 * q.dark, 'sine', p, t + i * .052); } }
      // a slow tune: warm chords with a few plucked notes, lower and sparser at night
      const C = [[0, 4, 7, 11], [-3, 0, 4, 7], [-7, -3, 0, 4], [-5, -1, 2, 7]], root = 130.81; if ((chord -= dt) < 0) { chord = 7.5; bar = (bar + 1) % 4; for (const s of C[bar]) { const g = a.createGain(), b = F('lowpass', lerp(900, 520, q.dark), .4, g), o = a.createOscillator(), o2 = a.createOscillator(); g.connect(wet); o.type = 'triangle'; o2.type = 'sine'; o.frequency.value = root * 2 ** (s / 12); o2.frequency.value = o.frequency.value * 2.003; o.connect(b); o2.connect(b); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.016 * hush, t + 2.4); g.gain.linearRampToValueAtTime(.0001, t + 9); o.start(t); o2.start(t); o.stop(t + 9.1); o2.stop(t + 9.1); } }
      if ((note -= dt) < 0) { note = [.47, .47, .94, 1.41][Math.random() * 4 | 0] * lerp(1, 1.8, q.dark); if (Math.random() < .62) { const s = C[bar], k = s[Math.random() * 4 | 0] + 12 * (1 + (Math.random() * 2 | 0)); tone(root * 2 ** (k / 12) * 2, .9, .017 * hush, 'sine', pan(Math.random() - .5, wet), t, 0, .012); } } void damp; void step;
    },
  };
}
