// Décor en parallaxe : matin -> plein soleil -> coucher de soleil
import { createCanvas, P, ink, circ, limb, txt, K, G, W, H, INK, DK, LT, rnd, mix, clamp } from './core.mjs';
export const VEL = 1850; // px/s
export const scroll = t => SCR(t); let SCR = t => t * VEL; export const setScroll = f => { SCR = f; };
const C3 = (t, a, b, d) => t < 17 ? mix(a, b, clamp(t / 17)) : mix(b, d, clamp((t - 17) / 11));
function tile(c, f, gap, sc, draw, seed = 0) { const o = sc * f, i0 = Math.floor((o - 500) / gap), i1 = Math.ceil((o + W + 500) / gap); for (let i = i0; i <= i1; i++) draw(i * gap - o + rnd(i + seed) * gap * .3, i); }
export function baobab(c, x, y, s) {
  c.save(); c.translate(x, y); c.scale(s, s);
  for (const [a, b, r] of [[-150, -330, 58], [-80, -390, 66], [10, -410, 74], [95, -385, 62], [160, -325, 56]]) circ(c, a, b, r, '#5fa83b', 6);
  ink(c, 'M -62 6 C -44 -60 -70 -150 -58 -210 C -90 -250 -140 -270 -160 -310 L -138 -318 C -110 -286 -70 -270 -42 -262 C -50 -300 -70 -330 -76 -372 L -52 -374 C -42 -330 -20 -300 -8 -276 C 0 -310 2 -350 6 -388 L 28 -386 C 26 -340 26 -300 30 -272 C 60 -290 84 -330 92 -360 L 112 -352 C 100 -310 84 -276 62 -250 C 90 -258 130 -280 148 -310 L 166 -300 C 140 -256 90 -220 64 -200 C 70 -140 50 -60 74 6 Z', '#a9785a', { lw: 6, sh: [['M -80 10 C -40 -60 -70 -140 -50 -220 L -20 -210 C -40 -130 -10 -60 -30 10 Z', DK]] });
  for (const [a, b, r] of [[-150, -340, 48], [-80, -402, 56], [10, -424, 62], [95, -398, 52], [160, -336, 46]]) { circ(c, a, b, r, '#7ccb4a', 0); c.fillStyle = 'rgba(255,255,255,.22)'; c.beginPath(); c.ellipse(a - r * .2, b - r * .4, r * .5, r * .3, -.4, 0, 7); c.fill(); } c.restore();
}
function hut(c, x, y, s, k) { c.save(); c.translate(x, y); c.scale(s, s); ink(c, 'M -70 0 L -66 -88 L 66 -88 L 70 0 Z', '#d99a5b', { sh: [['M -80 0 L -70 -90 L -30 -90 L -30 0 Z', DK]] }); ink(c, 'M -18 0 L -18 -58 C -10 -72 12 -72 20 -58 L 20 0 Z', '#5b2d1c', { lw: 4 }); ink(c, 'M -104 -74 C -60 -110 -30 -160 0 -190 C 30 -160 60 -110 104 -74 C 60 -84 -60 -84 -104 -74 Z', '#e9c46a', { sh: [['M -110 -60 L -10 -190 L -30 -80 Z', DK]] }); ink(c, 'M -40 -120 L -54 -90 M 4 -150 L 2 -96 M 40 -120 L 56 -92', null, { lw: 3 }); c.restore(); }
function bush(c, x, y, s, k) { c.save(); c.translate(x, y); c.scale(s, s); ink(c, 'M -60 0 C -90 -40 -50 -60 -40 -50 C -40 -90 10 -90 14 -58 C 40 -80 80 -40 56 0 Z', k ? '#4f9d3a' : '#6cba45', { lw: 5, sh: [['M -90 -20 L 90 -20 L 90 10 L -90 10 Z', DK]] }); c.restore(); }
const FANS = [['#e63946', 'ALLEZ !'], ['#3a86ff', 'WOW !'], ['#7b2cbf', 'PLUS HAUT !'], ['#2a9d8f', 'MAMIE ♥']];
export function world(c, t, face, o = {}) {
  const s = scroll(t), hy = 905;
  const g = c.createLinearGradient(0, 0, 0, hy); g.addColorStop(0, C3(t, '#2fb4e8', '#3cc3ee', '#5b3a9c')); g.addColorStop(.55, C3(t, '#8fe0f2', '#a8ecf0', '#ff7d5c')); g.addColorStop(1, C3(t, '#fff0c2', '#fff6cf', '#ffd36b')); c.fillStyle = g; c.fillRect(-60, -60, W + 120, hy + 80);
  const sy = K(t, [0, 640, 14, 250, 28, 690]), sx = K(t, [0, 180, 14, 850, 28, 800]);
  for (let i = 3; i > 0; i--) { c.fillStyle = 'rgba(255,244,190,.16)'; c.beginPath(); c.arc(sx, sy, 90 + i * 42 + Math.sin(t * 2 + i) * 6, 0, 7); c.fill(); } circ(c, sx, sy, 88, t > 20 ? '#ffe27a' : '#fff3a8', 6);
  tile(c, .035, 520, s, (x, i) => { const y = 430 + rnd(i * 3) * 300, k = .7 + rnd(i) * .7; c.save(); c.translate(x, y); c.scale(k, k); ink(c, 'M -110 30 C -150 30 -150 -20 -100 -18 C -96 -66 -30 -74 -14 -40 C 14 -70 74 -56 70 -14 C 120 -20 126 30 84 30 Z', C3(t, '#ffffff', '#ffffff', '#ffc2a3'), { lw: 5 }); c.restore(); }, 7);
  tile(c, .07, 640, s, (x, i) => { const h = 90 + rnd(i * 9) * 130; ink(c, `M ${(x - 420).toFixed(0)} 920 C ${(x - 200).toFixed(0)} 900 ${(x - 210).toFixed(0)} ${(900 - h).toFixed(0)} ${(x - 90).toFixed(0)} ${(890 - h).toFixed(0)} L ${(x + 120).toFixed(0)} ${(894 - h).toFixed(0)} C ${(x + 210).toFixed(0)} ${(900 - h).toFixed(0)} ${(x + 220).toFixed(0)} 900 ${(x + 440).toFixed(0)} 920 Z`, C3(t, '#e2a878', '#e79f6a', '#a8506e'), { lw: 5, j: 0 }); }, 3);
  // champs
  c.fillStyle = C3(t, '#93cf5a', '#a3d65a', '#c79a45'); c.beginPath(); c.moveTo(-60, 1100); for (let x = -60; x <= W + 60; x += 20) c.lineTo(x, 895 + Math.sin((x + s * .16) / 130) * 12 + Math.sin((x + s * .16) / 47) * 5); c.lineTo(W + 60, 1100); c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke();
  tile(c, .22, 760, s, (x, i) => { const k = ((i % 3) + 3) % 3; if (k === 0) baobab(c, x, 930, .82); else if (k === 1) { hut(c, x - 90, 932, .8); hut(c, x + 80, 944, .95); } else baobab(c, x, 925, .6); }, 5);
  // bord de route
  const ry = 1010; c.fillStyle = C3(t, '#e0935a', '#e58a4c', '#c8623f'); c.fillRect(-60, 948, W + 120, 80); ink(c, `M -60 948 L ${W + 60} 948`, null, { lw: 5 });
  tile(c, .8, 620, s, (x, i) => { const k = ((i % 4) + 4) % 4; if (o.nofans || k !== 2) { bush(c, x, 990, .8 + rnd(i) * .5, i & 1); return; }
    const f = FANS[((Math.floor(i / 4) % 3) + 3) % 3], jy = -Math.abs(Math.sin(t * 9 + i)) * 26; // supporters avec pancarte
    c.save(); c.translate(x, 1008 + jy); limb(c, [[-12, -40], [-16, 0 - jy * .5]], 18, '#2b2d3a'); limb(c, [[14, -40], [20, 0 - jy * .5]], 18, '#2b2d3a'); limb(c, [[0, -96], [0, -48]], 46, f[0]); limb(c, [[26, -98], [60, -150]], 15, '#7a4a2e'); limb(c, [[62, -120], [62, -200]], 8, '#c98a4b', 4); const w = f[1].length * 17 + 40; ink(c, `M ${62 - w / 2} -270 L ${62 + w / 2} -276 L ${62 + w / 2} -196 L ${62 - w / 2} -192 Z`, '#fff'); txt(c, f[1], 62, -234, 34, { ow: 0, fill: f[0] }); limb(c, [[-26, -98], [-56, -146 + Math.sin(t * 18) * 14]], 15, '#7a4a2e'); face(c, 0, -128, 36, { skin: '#7a4a2e', hair: '#1d1613', shirt: f[0], e: 'wow' }); c.restore(); }, 11);
  // route
  c.fillStyle = '#6f6b78'; c.fillRect(-60, ry, W + 120, 320); c.fillStyle = 'rgba(255,255,255,.07)'; c.fillRect(-60, ry, W + 120, 26); c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(-60, 1250, W + 120, 80);
  c.strokeStyle = INK; c.lineWidth = 6; c.beginPath(); c.moveTo(-60, ry); c.lineTo(W + 60, ry); c.moveTo(-60, 1330); c.lineTo(W + 60, 1330); c.stroke();
  tile(c, 1, 330, s, x => { ink(c, `M ${(x).toFixed(0)} 1152 L ${(x + 170).toFixed(0)} 1152 L ${(x + 164).toFixed(0)} 1168 L ${(x - 6).toFixed(0)} 1168 Z`, '#fff3d6', { lw: 4, j: 0 }); }, 0);
  c.strokeStyle = 'rgba(29,22,19,.55)'; c.lineCap = 'round'; tile(c, 1, 150, s, (x, i) => { const y = 1030 + rnd(i * 7) * 280, l = 20 + rnd(i * 3) * 80; c.lineWidth = 3; c.beginPath(); c.moveTo(x, y); c.lineTo(x + l, y + 3); c.stroke(); }, 2);
  // bordure + latérite au premier plan
  c.fillStyle = C3(t, '#d9824a', '#df7d42', '#b4563a'); c.fillRect(-60, 1330, W + 120, 700); tile(c, 1.06, 120, s, (x, i) => { c.fillStyle = i & 1 ? '#e63946' : '#fff'; c.fillRect(x - 70, 1333, 122, 24); }, 999); c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.moveTo(-60, 1358); c.lineTo(W + 60, 1358); c.stroke();
  for (const [f, y0, h, gap] of [[1.15, 1380, 160, 170], [1.4, 1540, 380, 210]]) tile(c, f, gap, s, (x, i) => { const y = y0 + rnd(i * 11) * h, l = 40 + rnd(i) * 130; c.strokeStyle = 'rgba(60,20,10,.45)'; c.lineWidth = 5; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + l / 2, y + 8, x + l, y); c.stroke(); if (i % 3 === 0) { c.fillStyle = 'rgba(90,30,15,.3)'; c.beginPath(); c.ellipse(x, y + 20, 16, 9, 0, 0, 7); c.fill(); } }, f);
  if (o.bump != null) { const x = o.bump; ink(c, `M ${(x - 90).toFixed(0)} 1236 C ${(x - 60).toFixed(0)} 1070 ${(x - 30).toFixed(0)} 1010 ${x.toFixed(0)} 1010 L ${(x + 70).toFixed(0)} 1010 C ${(x + 60).toFixed(0)} 1080 ${(x + 30).toFixed(0)} 1200 ${(x + 10).toFixed(0)} 1330 L ${(x - 110).toFixed(0)} 1330 Z`, '#ffc91f', { j: 0 }); }
}
export function foreground(c, t) {
  const s = scroll(t); tile(c, 1.75, 900, s, (x, i) => { c.save(); c.translate(x, 1840); c.scale(2.3, 2.3); const g = i & 1 ? '#3f8a35' : '#59a63e'; ink(c, 'M -90 10 C -110 -60 -130 -80 -150 -90 C -100 -90 -70 -50 -60 -20 C -60 -80 -70 -130 -90 -160 C -40 -120 -30 -60 -24 -20 C -14 -80 0 -120 30 -150 C 20 -100 20 -50 16 -10 C 40 -60 70 -80 110 -84 C 80 -60 60 -20 56 10 Z', g, { lw: 4 }); c.restore(); }, 21);
  // traits de vitesse
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineCap = 'round'; for (let i = 0; i < 16; i++) { const v = 3400 + rnd(i) * 1300, L = 170 + rnd(i * 5) * 200, x = W + 300 - ((t * v + rnd(i * 7) * 4000) % 2600), y = 620 + rnd(i * 13 + Math.floor((t * v + rnd(i * 7) * 4000) / 2600)) * 680; c.lineWidth = 4 + rnd(i * 2) * 4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + L, y); c.stroke(); }
}
// Particules déterministes (poussière, étincelles)
export function puffs(c, t, t0, t1, pos, o = {}) {
  const rate = o.rate || 26, life = o.life || .7; for (let n = Math.max(0, Math.ceil((t - life - t0) * rate)); n / rate + t0 <= Math.min(t, t1); n++) {
    const b = t0 + n / rate, a = (t - b) / life; if (a < 0 || a > 1) continue; const [x, y] = pos(b), q = rnd(n * 3 + t0), dx = -(scroll(t) - scroll(b)) * (o.drag ?? .7);
    if (o.spark) { const px = x + dx + q * 50, py = y - q * 130 * a + 190 * a * a; c.strokeStyle = n % 2 ? '#ffe14a' : '#ff8a1f'; c.lineWidth = 6 * (1 - a) + 2; c.lineCap = 'round'; c.beginPath(); c.moveTo(px, py); c.lineTo(px + 34 * (1 - a), py - 12 + 20 * a); c.stroke(); }
    else { const r = (o.r || 30) * (.4 + a) * (.7 + q * .6); c.globalAlpha = 1 - a; circ(c, x + dx, y - r * .4 - a * 50 * q, r, o.col || '#f0c9a0', 4.5, 'rgba(29,22,19,.75)'); c.globalAlpha = 1; } }
}
