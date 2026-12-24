import { readHand } from './algo.js';
const V = '1.5.0', CDN = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${V}/wasm`, MODEL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
const BONES = [[0, 1, 2, 3, 4], [0, 5, 6, 7, 8], [5, 9, 10, 11, 12], [9, 13, 14, 15, 16], [13, 17, 18, 19, 20], [0, 17]];
export async function startHands(video, view, onPose) {
  if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(new Error(), { name: 'NoCamera' });
  const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 320, height: 240, facingMode: 'user' }, audio: false }); let on = true, lm, timer; const stop = () => { on = false; clearTimeout(timer); stream.getTracks().forEach(t => t.stop()); video.srcObject = null; lm?.close(); };
  try {
    video.srcObject = stream; await video.play(); const { FilesetResolver, HandLandmarker } = await import('@mediapipe/tasks-vision'); const fs = await FilesetResolver.forVisionTasks(CDN); const opt = d => ({ baseOptions: { modelAssetPath: MODEL, delegate: d }, runningMode: 'VIDEO', numHands: 1 }); try { lm = await HandLandmarker.createFromOptions(fs, opt('GPU')); } catch { lm = await HandLandmarker.createFromOptions(fs, opt('CPU')); }
  } catch (e) { stop(); throw e; }
  const g = view.getContext('2d'); let s = { steer: 0, throttle: 0 }, pose = 'other', cand = '', n = 0, last = -1;
  const loop = () => { if (!on) return; const t0 = performance.now(); if (video.currentTime !== last && video.readyState > 1) { last = video.currentTime; const l = lm.detectForVideo(video, t0).landmarks?.[0], W = view.width, H = view.height; g.save(); g.scale(-1, 1); g.drawImage(video, -W, 0, W, H); g.restore(); g.fillStyle = 'rgba(13,43,33,.45)'; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(243,240,226,.5)'; g.lineWidth = 1.5; g.strokeRect(W * .44, H * .51, W * .12, H * .1);
      if (l) { const h = readHand(l); if (h.pose === cand) n++; else { cand = h.pose; n = 1; } if (n >= 3) pose = cand; const drive = pose === 'palm', k = drive ? .32 : .5; s.steer += ((drive ? h.steer : 0) - s.steer) * k; s.throttle += ((drive ? h.throttle : 0) - s.throttle) * k; g.strokeStyle = '#e0aa45'; g.lineWidth = 3; g.lineJoin = 'round'; for (const b of BONES) { g.beginPath(); b.forEach(i => g.lineTo((1 - l[i].x) * W, l[i].y * H)); g.stroke(); } g.fillStyle = '#e0562b'; g.beginPath(); g.arc(h.cx * W, h.cy * H, 6, 0, 7); g.fill(); onPose({ seen: true, pose, steer: s.steer, throttle: s.throttle, fingers: h.fingers }); } else { n = 0; pose = 'other'; s = { steer: 0, throttle: 0 }; onPose({ seen: false, pose, steer: 0, throttle: 0, fingers: null }); } }
    timer = setTimeout(loop, Math.max(8, 45 - (performance.now() - t0))); }; loop(); return stop;
}
