import { readHand, euro } from './algo.js';
const V = '1.5.0', CDN = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${V}/wasm`, MODEL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
const BONES = [[0, 1, 2, 3, 4], [0, 5, 6, 7, 8], [5, 9, 10, 11, 12], [9, 13, 14, 15, 16], [13, 17, 18, 19, 20], [0, 17]], TIPS = [4, 8, 12, 16, 20];
// Hand signs: fist stops, palm drives forward, back of the hand reverses, the number of fingers is the speed, tilting steers.
// Which side is showing follows from two things. One: whether the index or the little finger comes first, which the model reads right for any skin
// and light. Two: whether it is a left or a right hand, which cannot change, so it is learned over many frames. The model's one weak spot is a palm
// whose lines and folds are lost in poor light: it then calls it the back of the other hand. The reverse hardly happens. So a frame
// with visible palm detail is strong proof of which hand it is, and one that looks like a back is weak proof that cannot undo strong proof.
// Skin colour plays no part. It starts by asking for an open palm, which also sets the angle that counts as straight
export function signs() {
  let mode = 'find', hold = 0, wrong = 0, seen = -1e9, zero = 0, dir = 1, zs = [], hist = [], count = 0, tilt = 0, fistT = 0, who = 0, odds = 0, sure = false, face = 0, conf = 0; const f = euro(1.6, 3), lim = (v, a, b) => Math.max(a, Math.min(b, v)), ease = (dt, s) => Math.min(.5, 1 - Math.exp(-dt / s));
  // label: { right, score } from the model, or nothing. odds: above 0 a right hand, below 0 a left hand
  function look(h, label, dt) {
    if (!h.count || Math.abs(h.facing) < .25) return; // a fist or a hand seen from its edge says nothing about its side
    if (label) {
      const s = label.right ? 1 : -1, palm = h.facing * s < 0; let v = odds + s * (palm ? 14 : 3.5) * lim((label.score - .55) / .4, .05, 1) * Math.min(dt, .1); conf += (label.score - conf) * ease(dt, .4);
      if (sure && !palm && s !== who) v = who > 0 ? Math.max(v, 1.2) : Math.min(v, -1.2); if (palm && s === who && Math.abs(v) > 2) sure = true;
      odds = lim(v, -5, 5); const w = Math.sign(odds); if (w !== who && Math.abs(odds) > (who ? .8 : 1)) { who = w; face = 0; sure = palm; }
    } else if (!who) who = h.facing < 0 ? 1 : -1; // no label at all: take the first side as the palm
    if (who) face += (lim(h.facing * -who * 1.5, -1, 1) - face) * ease(dt, .11);
  }
  return (l, t, dt, label, q) => {
    const o = { seen: !!l, mode, dir, side: 0, count: 0, tilt: 0, steer: 0, speed: 0, fist: 0, hold: 0, fingers: null };
    if (!l) { if (t - seen > 350) { hist = []; count = 0; face = 0; sure = false; odds = lim(odds, -1.5, 1.5); if (t - seen > 1800) who = odds = 0; } if (t - seen > 1800 && mode !== 'find') { mode = 'find'; hold = wrong = 0; zs = []; } o.mode = mode; if (mode === 'drive' && t - seen <= 350) Object.assign(o, { count, dir, tilt, steer: steerOf(tilt), speed: count / 5 }); return o; }
    seen = t; const h = readHand(l, q); o.fingers = h.fingers; const ang = f(h.angle, dt); look(h, label, dt); let side = o.side = Math.abs(face) > .3 ? Math.sign(face) : 0;
    if (mode === 'find') {
      if (h.count >= 4 && side) {
        if (side < 0) wrong += dt; else wrong = 0;
        if (wrong > 2.5 && conf < .85) { who = -who; odds = who * 2; sure = true; face = -face; side = o.side = 1; wrong = 0; } // asked for the palm, and the picture is too poor to say otherwise: believe the person
        if (side > 0 || wrong > 3) { hold += dt; zs.push(ang); } else { hold = 0; zs = []; } // three seconds of a clear back is accepted too, so nobody gets stuck here
      } else { hold = Math.max(0, hold - dt * 2); if (!hold) zs = []; }
      if (hold > .7) { zero = lim(zs.slice(-12).reduce((a, b) => a + b, 0) / Math.min(12, zs.length), -.35, .35); mode = 'drive'; dir = side; hist = []; } o.mode = mode; o.dir = dir; o.hold = Math.min(1, hold / .7); return o;
    }
    if (side && h.count) dir = side; // edge-on hands and fists keep the last direction
    hist.push(h.count); if (hist.length > 5) hist.shift(); const votes = [0, 0, 0, 0, 0, 0]; hist.forEach(c => votes[c]++); const best = votes.indexOf(Math.max(...votes)); if (votes[best] >= 3) count = best; if (!count) fistT += dt; else fistT = 0;
    tilt = count ? Math.atan2(Math.sin(ang - zero), Math.cos(ang - zero)) : 0; return Object.assign(o, { mode, dir, count, tilt, steer: steerOf(tilt), speed: count / 5, fist: fistT });
  };
}
export const steerOf = a => { const d = Math.abs(a) * 57.3, k = d < 7 ? 0 : Math.min(1, (d - 7) / 30); return Math.sign(a) * (k * .65 + k * k * .35); }; // 7 degrees of slack, full lock at 37
// Fetched as soon as the city is open, so a later update of the site can't pull these files away
let lib; export const warm = () => lib ||= import('@mediapipe/tasks-vision').catch(e => { lib = null; throw e; });
// What the model looks at: a half-size copy of the picture. While no hand is found it tries, in turn, the picture as it is, a softened one (camera grain
// hides dark skin and dim hands far more than colour does), and softened (each frame is also mixed with the ones before, since grain changes and a hand hardly does), then with the shadows lifted once and twice (a dark room, or a bright window behind). It keeps what worked
export function eye() {
  const mk = () => { const c = document.createElement('canvas'); return [c, c.getContext('2d')]; }, [c, g] = mk(), [d, dg] = mk(), [s, sg] = mk(), [m, mg] = mk(); s.width = 16; s.height = 12; let step = 0, miss = 0, tick = 0, light = 1;
  return { get step() { return step; }, get light() { return light; },
    look(v, w = v.videoWidth, h = v.videoHeight) {
      const k = Math.min(.5, 360 / Math.max(w, h)), W = Math.round(w * k / 2) * 2, H = Math.round(h * k / 2) * 2; if (c.width !== W || c.height !== H) { c.width = W; c.height = H; d.width = m.width = W / 2; d.height = m.height = H / 2; }
      g.globalCompositeOperation = dg.globalCompositeOperation = sg.globalCompositeOperation = 'copy'; g.imageSmoothingQuality = 'high'; g.drawImage(v, 0, 0, W, H); if (step) { dg.drawImage(c, 0, 0, W / 2, H / 2); mg.globalAlpha = .45; mg.drawImage(d, 0, 0); g.drawImage(m, 0, 0, W, H); }
      if (tick++ % 20 === 0) { sg.drawImage(c, 0, 0, 16, 12); const p = sg.getImageData(0, 0, 16, 12).data; let q = 0; for (let i = 0; i < p.length; i += 4) q += p[i] * .3 + p[i + 1] * .59 + p[i + 2] * .11; light = q / 192 / 255; }
      g.globalCompositeOperation = 'screen'; for (let i = 1; i < step; i++) g.drawImage(c, 0, 0); return c;
    },
    found(yes) { if (yes) miss = 0; else if (++miss > 5) { miss = 0; step = (step + 1) % 4; } } };
}
export async function startHands(video, view, onPose) {
  if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(new Error(), { name: 'NoCamera' });
  const stream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 30 }, facingMode: 'user' }, audio: false }); let on = true, lm, timer; const stop = () => { on = false; clearTimeout(timer); stream.getTracks().forEach(t => t.stop()); video.srcObject = null; lm?.close(); };
  try {
    video.srcObject = stream; await video.play(); const { FilesetResolver, HandLandmarker } = await warm(); const fs = await FilesetResolver.forVisionTasks(CDN), opt = d => ({ baseOptions: { modelAssetPath: MODEL, delegate: d }, runningMode: 'VIDEO', numHands: 1, minHandDetectionConfidence: .3, minHandPresenceConfidence: .3, minTrackingConfidence: .4 }); try { lm = await HandLandmarker.createFromOptions(fs, opt('GPU')); } catch { lm = await HandLandmarker.createFromOptions(fs, opt('CPU')); }
  } catch (e) { stop(); throw e; }
  const g = view.getContext('2d'), W = view.width, H = view.height, read = signs(), cam = eye(); let last = -1, prev = 0, gone = 0;
  const loop = () => { if (!on) return; const t = performance.now(); if (video.currentTime !== last && video.readyState > 1) { last = video.currentTime; const dt = Math.min(.2, (t - prev) / 1000 || .033); prev = t; const r = lm.detectForVideo(cam.look(video), t), l = r.landmarks?.[0], c = r.handedness?.[0]?.[0], o = read(l, t, dt, c && { right: c.categoryName === 'Right', score: c.score }, video.videoHeight / video.videoWidth || .75); cam.found(!!l); gone = l && o.side ? 0 : gone + dt; o.dark = gone > 2.5 && cam.light < .22; onPose(o); draw(l, o); } timer = setTimeout(loop, Math.max(6, 28 - (performance.now() - t))); };
  function draw(l, o) {
    g.save(); g.scale(-1, 1); g.drawImage(video, -W, 0, W, H); g.restore(); g.fillStyle = 'rgba(10,14,40,.5)'; g.fillRect(0, 0, W, H); const col = o.mode === 'find' ? '#f5f3ff' : !o.count ? '#ff6b4f' : o.dir > 0 ? '#5fe6ff' : '#ffb547';
    if (l) { const u = o.fingers || []; g.lineJoin = g.lineCap = 'round'; g.strokeStyle = 'rgba(245,243,255,.75)'; g.lineWidth = 4; for (const b of BONES) { g.beginPath(); b.forEach(i => g.lineTo((1 - l[i].x) * W, l[i].y * H)); g.stroke(); } TIPS.forEach((i, k) => { if (u[k] > .5) { g.fillStyle = col; g.beginPath(); g.arc((1 - l[i].x) * W, l[i].y * H, 11, 0, 7); g.fill(); } }); }
    if (o.mode === 'find') { g.strokeStyle = 'rgba(245,243,255,.5)'; g.lineWidth = 9; g.beginPath(); g.arc(W / 2, H / 2, 120, 0, 7); g.stroke(); g.strokeStyle = '#5fe6ff'; g.beginPath(); g.arc(W / 2, H / 2, 120, -1.571, -1.571 + 6.283 * (o.hold || 0)); g.stroke(); return; }
    const R = 150, cy = H + 34, A = a => -1.571 + a; g.strokeStyle = 'rgba(245,243,255,.35)'; g.lineWidth = 16; g.beginPath(); g.arc(W / 2, cy, R, A(-.65), A(.65)); g.stroke(); g.strokeStyle = 'rgba(245,243,255,.8)'; g.beginPath(); g.arc(W / 2, cy, R, A(-.12), A(.12)); g.stroke(); const a = Math.max(-.65, Math.min(.65, o.tilt)); g.fillStyle = col; g.beginPath(); g.arc(W / 2 + Math.sin(a) * R, cy - Math.cos(a) * R, 17, 0, 7); g.fill(); // steering gauge
    for (let i = 0; i < 5; i++) { g.fillStyle = i < o.count ? col : 'rgba(245,243,255,.22)'; g.fillRect(16, H - 40 - i * 34, 30, 26); }
  } loop(); return stop;
}
