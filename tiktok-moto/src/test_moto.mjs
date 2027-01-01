// Test de mouvement rapide (décor provisoire) : node src/test_moto.mjs i n sortie.mp4   (segment i sur n)
import { createCanvas, G, W, H, rnd, smooth } from './core.mjs'; import { equipage } from './motocross.mjs'; import { spawn } from 'child_process'; import { once } from 'events';
const [, , si, sn, out] = process.argv, F = 60, D = 10, N = D * F, V = 7000, SOL = 1180, S = 1.38, TR = .2;
// [instant, pose, guidon tourné, angle, x, regarde derrière]
const EV = [[0, 'assis', 0, .3, 300], [.55, 'sol', 1, 1.27, 520], [1.5, 'assis', 0, .32, 290], [1.95, 'leve', 1, .62, 360], [2.6, 'leve', 1, .62, 380, 1], [3.05, 'assis', 1, 1.14, 480], [3.6, 'leve', 1, .6, 330], [3.95, 'assis', 1, 1.18, 500], [4.45, 'sol', 1, 1.3, 540], [5.2, 'leve', 0, .04, 250], [5.55, 'leve', 0, .85, 400], [5.95, 'leve', 0, .1, 260], [6.3, 'assis', 0, 1.0, 430], [6.75, 'sol', 1, 1.27, 530], [7.15, 'assis', 0, .5, 320], [7.5, 'sol', 1, 1.3, 540], [8.3, 'leve', 1, .62, 380, 1], [8.9, 'assis', 1, 1.18, 490], [9.4, 'assis', 0, .3, 300]];
// ressorts : départ sec, petit dépassement, retour
const st = []; { let a = .3, va = 0, x = 300, vx = 0, lx = 0, vlx = 0, px = 300, sh = 0; for (let f = 0; f < N; f++) { const t = f / F; let e = 0; while (e + 1 < EV.length && EV[e + 1][0] <= t) e++; const n = 8, d = 1 / F / n; for (let i = 0; i < n; i++) { va += ((EV[e][3] - a) * 620 - va * 27) * d; a += va * d; vx += ((EV[e][4] - x) * 420 - vx * 27) * d; x += vx * d; vlx += (-lx * 500 - vlx * 22 - va * 95) * d; lx += vlx * d; } if (a < 0) { a = 0; sh = 1; if (va < 0) va *= -.35; } if (e && Math.abs(t - EV[e][0]) < .5 / F) sh = Math.max(sh, .55); sh *= .86; st.push({ a, x, e, lx: Math.max(-16, Math.min(16, lx)), va, sh }); } }
const cv = createCanvas(W, H), c = cv.getContext('2d'), m = (v, n) => ((v % n) + n) % n, K = '#15130f';
const trait = (x, y, l, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + l, y + 2); c.stroke(); };
const nuage = (x, y, r, al, col) => { c.globalAlpha = al; c.fillStyle = col; c.strokeStyle = K; c.lineWidth = 3; c.beginPath(); for (let i = 0; i < 6; i++) { const q = i * 1.047 + r; c.moveTo(x + Math.cos(q) * r * .6 + r * .5, y + Math.sin(q) * r * .5); c.arc(x + Math.cos(q) * r * .6, y + Math.sin(q) * r * .5, r * .5, 0, 7); } c.stroke(); c.fill(); c.globalAlpha = 1; };
function frame(f) {
  const t = f / F, s = st[f], e = EV[s.e], p = EV[Math.max(0, s.e - 1)], dx = t * V; G.t = t; G.boil = Math.floor(t * 12) % 4;
  c.save(); const z = 1 + s.sh * .035; c.translate(540, SOL - 200); c.scale(z, z); c.translate(-540 + (rnd(f * 3.1) - .5) * 22 * s.sh, -SOL + 200 + (rnd(f * 5.7) - .5) * 26 * s.sh);
  c.fillStyle = '#fbfaf7'; c.fillRect(-60, -60, W + 120, 800); c.fillStyle = '#b89760'; c.fillRect(-60, 640, W + 120, 1400); c.fillStyle = '#8b8984'; c.fillRect(-60, 930, W + 120, 400);
  c.fillStyle = K; for (const y of [638, 928, 1328]) c.fillRect(-60, y, W + 120, 4);
  // repères de vitesse : poteaux et buissons
  for (let i = 0; i < 3; i++) { const x = m(i * 620 - dx, 1860) - 340; if (i < 2) { c.fillStyle = '#7fb877'; c.strokeStyle = K; c.lineWidth = 4; c.beginPath(); c.moveTo(x - 110, 640); c.quadraticCurveTo(x - 120, 560, x - 50, 560); c.quadraticCurveTo(x, 480, x + 60, 550); c.quadraticCurveTo(x + 140, 550, x + 130, 640); c.closePath(); c.fill(); c.stroke(); } else { c.fillStyle = '#8a6a4a'; c.strokeStyle = K; c.lineWidth = 4; c.beginPath(); c.rect(x, 330, 26, 310); c.fill(); c.stroke(); } }
  for (let i = 0; i < 22; i++) { const low = i % 3, y = low === 0 ? 680 + rnd(i) * 220 : low === 1 ? 960 + rnd(i) * 340 : 1380 + rnd(i) * 500, sp = low === 2 ? 1.25 : 1; trait(m(rnd(i * 7) * 1500 - dx * sp, 1500) - 200, y, 60 + rnd(i * 3) * 110, 4, '#2c2115'); }
  for (let i = 0; i < 5; i++) { const on = rnd(Math.floor(t * 14) * 9 + i); if (on > .45) trait(rnd(i + Math.floor(t * 30)) * 900, 120 + rnd(i * 11 + Math.floor(t * 30)) * 480, 220 + on * 260, 3, 'rgba(30,26,20,.28)'); } // traits de vent
  const x = s.x, rz = x; // fumée du pneu arrière
  for (let i = 9; i >= 0; i--) { const age = (i + m(t * 26, 1)) / 10, o = Math.floor(t * 26) - i; nuage(rz - 50 - age * 560 * (.7 + rnd(o) * .5), SOL - 16 - age * 70 * rnd(o * 3), (14 + age * 60) * Math.min(1, (1 - age) * 2.2), 1, '#eeeae2'); }
  const k = s.e ? smooth(t, e[0], e[0] + TR) : 1, r = equipage(c, { x, y: SOL - Math.abs(Math.sin(t * 31)) * 4, s: S, ang: s.a + Math.sin(t * 23) * .012, rot: dx / 93, turn: e[2], pose: e[1], de: { pose: p[1], turn: p[2] }, k, back: e[5], lag: [s.lx, -Math.abs(s.lx) * .3] });
  if (r.sol) { for (let i = 0; i < 9; i++) { const g = m(t * 9 + i / 9, 1), q = Math.floor(t * 9 + i / 9) * 5 + i; c.fillStyle = i % 2 ? '#ffb31a' : '#fff3b0'; c.strokeStyle = K; c.lineWidth = 2; c.beginPath(); c.arc(r.main[0] - g * 230 * (.5 + rnd(q)), SOL - 6 - Math.sin(g * 3) * 80 * rnd(q * 3), 8 * (1 - g) + 2, 0, 7); c.fill(); c.stroke(); } for (let i = 0; i < 4; i++) { const y = SOL - 4 - i * 13; trait(r.main[0] - 30 - rnd(f + i) * 30, y, -50 - rnd(f * 2 + i) * 45, 4, K); } }
  c.restore();
}
if (out.endsWith('.png')) { const fs = await import('fs'); frame(+si); fs.writeFileSync(out, cv.toBuffer('image/png')); } else {
  const a = Math.round(N * si / sn), b = Math.round(N * (+si + 1) / sn), ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', F, '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-threads', '1', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = a; f < b; f++) { frame(f); if (!ff.stdin.write(Buffer.from(c.getImageData(0, 0, W, H).data.buffer))) await once(ff.stdin, 'drain'); } ff.stdin.end(); await once(ff, 'close');
}
