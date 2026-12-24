import { readHand, euro } from './algo.js';
const V = '1.5.0', CDN = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${V}/wasm`, MODEL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
const BONES = [[0, 1, 2, 3, 4], [0, 5, 6, 7, 8], [5, 9, 10, 11, 12], [9, 13, 14, 15, 16], [13, 17, 18, 19, 20], [0, 17]], TIPS = [4, 8, 12, 16, 20];
// Hand signs: fist stops, palm drives forward, back of the hand reverses, the number of fingers is the speed, tilting steers.
// It starts by asking for an open palm: that shows which side is the palm for this hand, and which angle counts as straight
export function signs() {
  let mode = 'find', hold = 0, seen = -1e9, side = 1, zero = 0, dir = 1, flip = 0, zs = [], ss = [], hist = [], count = 0, tilt = 0, fistT = 0; const f = euro(1.6, 3), lim = (v, a, b) => Math.max(a, Math.min(b, v));
  return (l, t, dt) => {
    const o = { seen: !!l, mode, dir, count: 0, tilt: 0, steer: 0, speed: 0, fist: 0, hold: 0, fingers: null };
    if (!l) { if (t - seen > 350) { hist = []; count = 0; } if (t - seen > 1800 && mode !== 'find') { mode = 'find'; hold = 0; zs = []; ss = []; } o.mode = mode; if (mode === 'drive' && t - seen <= 350) Object.assign(o, { count, dir, tilt, steer: steerOf(tilt), speed: count / 5 }); return o; }
    seen = t; const h = readHand(l); o.fingers = h.fingers; const ang = f(h.angle, dt);
    if (mode === 'find') { if (h.count >= 4 && Math.abs(h.facing) > .3) { hold += dt; zs.push(ang); ss.push(h.facing); if (hold > .8) { side = Math.sign(ss.reduce((a, b) => a + b, 0)) || 1; zero = lim(zs.slice(-12).reduce((a, b) => a + b, 0) / Math.min(12, zs.length), -.35, .35); mode = 'drive'; dir = 1; flip = 0; hist = []; } } else { hold = Math.max(0, hold - dt * 2); if (!hold) { zs = []; ss = []; } } o.mode = mode; o.hold = Math.min(1, hold / .8); return o; }
    const face = h.facing * side; if (Math.abs(face) > .28 && Math.sign(face) !== dir && h.count >= 2) { if ((flip += dt) > .13) { dir = -dir; flip = 0; } } else flip = 0; // edge-on hands keep the last direction
    hist.push(h.count); if (hist.length > 5) hist.shift(); const votes = [0, 0, 0, 0, 0, 0]; hist.forEach(c => votes[c]++); const best = votes.indexOf(Math.max(...votes)); if (votes[best] >= 3) count = best; if (!count) fistT += dt; else fistT = 0;
    tilt = count ? Math.atan2(Math.sin(ang - zero), Math.cos(ang - zero)) : 0; return Object.assign(o, { mode, dir, count, tilt, steer: steerOf(tilt), speed: count / 5, fist: fistT });
  };
}
export const steerOf = a => { const d = Math.abs(a) * 57.3, k = d < 7 ? 0 : Math.min(1, (d - 7) / 30); return Math.sign(a) * (k * .65 + k * k * .35); }; // 7 degrees of slack, full lock at 37
// Fetched as soon as the city is open, so a later update of the site can't pull these files away
let lib; export const warm = () => lib ||= import('@mediapipe/tasks-vision').catch(e => { lib = null; throw e; });
export async function startHands(video, view, onPose) {
  if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(new Error(), { name: 'NoCamera' });
  const stream = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 30 }, facingMode: 'user' }, audio: false }); let on = true, lm, timer; const stop = () => { on = false; clearTimeout(timer); stream.getTracks().forEach(t => t.stop()); video.srcObject = null; lm?.close(); };
  try {
    video.srcObject = stream; await video.play(); const { FilesetResolver, HandLandmarker } = await warm(); const fs = await FilesetResolver.forVisionTasks(CDN), opt = d => ({ baseOptions: { modelAssetPath: MODEL, delegate: d }, runningMode: 'VIDEO', numHands: 1, minHandDetectionConfidence: .5, minHandPresenceConfidence: .4, minTrackingConfidence: .4 }); try { lm = await HandLandmarker.createFromOptions(fs, opt('GPU')); } catch { lm = await HandLandmarker.createFromOptions(fs, opt('CPU')); }
  } catch (e) { stop(); throw e; }
  const g = view.getContext('2d'), W = view.width, H = view.height, read = signs(); let last = -1, prev = 0;
  const loop = () => { if (!on) return; const t = performance.now(); if (video.currentTime !== last && video.readyState > 1) { last = video.currentTime; const dt = Math.min(.2, (t - prev) / 1000 || .033); prev = t; const l = lm.detectForVideo(video, t).landmarks?.[0], o = read(l, t, dt); onPose(o); draw(l, o); } timer = setTimeout(loop, Math.max(6, 28 - (performance.now() - t))); };
  function draw(l, o) {
    g.save(); g.scale(-1, 1); g.drawImage(video, -W, 0, W, H); g.restore(); g.fillStyle = 'rgba(10,14,40,.5)'; g.fillRect(0, 0, W, H); const col = o.mode === 'find' ? '#f5f3ff' : !o.count ? '#ff6b4f' : o.dir > 0 ? '#5fe6ff' : '#ffb547';
    if (l) { const u = o.fingers || []; g.lineJoin = g.lineCap = 'round'; g.strokeStyle = 'rgba(245,243,255,.75)'; g.lineWidth = 4; for (const b of BONES) { g.beginPath(); b.forEach(i => g.lineTo((1 - l[i].x) * W, l[i].y * H)); g.stroke(); } TIPS.forEach((i, k) => { if (u[k] > .5) { g.fillStyle = col; g.beginPath(); g.arc((1 - l[i].x) * W, l[i].y * H, 11, 0, 7); g.fill(); } }); }
    if (o.mode === 'find') { g.strokeStyle = 'rgba(245,243,255,.5)'; g.lineWidth = 9; g.beginPath(); g.arc(W / 2, H / 2, 120, 0, 7); g.stroke(); g.strokeStyle = '#5fe6ff'; g.beginPath(); g.arc(W / 2, H / 2, 120, -1.571, -1.571 + 6.283 * (o.hold || 0)); g.stroke(); return; }
    const R = 150, cy = H + 34, A = a => -1.571 + a; g.strokeStyle = 'rgba(245,243,255,.35)'; g.lineWidth = 16; g.beginPath(); g.arc(W / 2, cy, R, A(-.65), A(.65)); g.stroke(); g.strokeStyle = 'rgba(245,243,255,.8)'; g.beginPath(); g.arc(W / 2, cy, R, A(-.12), A(.12)); g.stroke(); const a = Math.max(-.65, Math.min(.65, o.tilt)); g.fillStyle = col; g.beginPath(); g.arc(W / 2 + Math.sin(a) * R, cy - Math.cos(a) * R, 17, 0, 7); g.fill(); // steering gauge
    for (let i = 0; i < 5; i++) { g.fillStyle = i < o.count ? col : 'rgba(245,243,255,.22)'; g.fillRect(16, H - 40 - i * 34, 30, 26); }
  } loop(); return stop;
}
