// Le chien (et le chat), dessinés comme le reste : trait noir, aplats. Repère : sol y=0, x=0 au milieu du corps, tête à droite.
// chien(c, {x, y, s, t, ph (phase de galop, 1 = un cycle), ang, pose:'galop'|'freine'|'assis'|'vole'|'marche', bouche, regarde}) -> {cou:[x,y]} point d'attache de la corde
import { ik, rnd, G, lerp } from './core.mjs';
const K = '#15130f', LW = 5, PI = Math.PI, s = Math.sin, co = Math.cos, j = k => (rnd(k * 7.1 + G.boil * 13) - .5) * 1.6;
const A = { f: '#c98545', d: '#a5672f', b: '#fff6e6', m: '#5a3820', n: '#1b1715' };
const blob = (c, p, f, lw = LW) => { const n = p.length, q = p.map((v, i) => [v[0] + j(i + v[0]), v[1] + j(i * 3 + v[1])]); c.beginPath(); c.moveTo((q[n - 1][0] + q[0][0]) / 2, (q[n - 1][1] + q[0][1]) / 2); for (let i = 0; i < n; i++) { const a = q[i], b = q[(i + 1) % n]; c.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (lw) { c.strokeStyle = K; c.lineWidth = lw; c.lineJoin = 'round'; c.stroke(); } };
const tube = (c, p, w, f) => { c.lineCap = c.lineJoin = 'round'; for (const [W, k] of [[w + LW * 2, K], [w, f]]) { c.strokeStyle = k; c.lineWidth = W; c.beginPath(); c.moveTo(...p[0]); if (p.length === 3) c.quadraticCurveTo(...p[1], ...p[2]); else c.lineTo(...p[1]); c.stroke(); } };
function patte(c, h, p, dir, col, arr, l = 62) { const [, g] = ik(h, p, l, l, dir); tube(c, [h, g], arr ? 34 : 26, col); tube(c, [g, p], 17, col); c.save(); c.translate(...p); blob(c, [[-13, -11], [6, -14], [25, -7], [28, 7], [6, 11], [-14, 9]], A.b, 4); c.restore(); c.strokeStyle = col; c.lineWidth = arr ? 33 : 25; c.lineCap = 'butt'; c.beginPath(); c.moveTo(...h); c.lineTo(lerp(h[0], g[0], .8), lerp(h[1], g[1], .8)); c.stroke(); c.fillStyle = col; c.beginPath(); c.arc(h[0], h[1] - 3, arr ? 25 : 21, 0, 7); c.fill(); }
export function chien(c, o) {
  const t = o.t, P = (o.ph || 0) * 2 * PI, pose = o.pose || 'galop', gal = pose === 'galop'; c.save(); c.translate(o.x, o.y); c.scale(o.s || 1, o.s || 1);
  const saut = gal ? Math.max(0, s(P + .6)) * 26 : 0, et = gal ? s(P) : pose === 'vole' ? .9 : 0; // et : extension du corps
  if (!o.sansOmbre) { c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(0, 3 + (o.lift || 0), 150, 8, 0, 0, 7); c.fill(); }
  c.translate(0, -saut); if (o.ang) { c.translate(0, -110); c.rotate(o.ang); c.translate(0, 110); }
  let hA = [-84 - et * 14, -116], hV = [78 + et * 14, -122], pA, pA2, pV, pV2, tt = [150 + et * 14, -208 + s(P + 1) * (gal ? 9 : 3)], tr = gal ? s(P + 1.2) * .09 : 0, dos = gal ? -et * 16 : 0;
  if (gal) { const f = (h, q, am) => [h[0] + co(P + q) * am, Math.min(-9, -10 - Math.max(0, -s(P + q)) * 62) + saut]; pA = f(hA, 2.5, 108); pA2 = f([hA[0] + 8, 0], 2.0, 104); pV = f(hV, -.2, 110); pV2 = f([hV[0] + 8, 0], -.75, 104); }
  else if (pose === 'vole') { pA = [-186, -62 + s(t * 20) * 6]; pA2 = [-172, -40]; pV = [182, -96 + s(t * 20) * 6]; pV2 = [172, -66]; tr = -.15; }
  else if (pose === 'freine') { hA = [-66, -70]; hV = [72, -116]; pA = [30, -9]; pA2 = [14, -9]; pV = [158, -9]; pV2 = [144, -9]; tt = [128, -206]; tr = -.12; dos = -14; }
  else if (pose === 'assis') { hA = [-52, -52]; hV = [40, -134]; pA = [14, -9]; pA2 = [2, -9]; pV = [64, -9]; pV2 = [50, -9]; tt = [84, -236 + s(t * 16) * 4]; tr = -.08; }
  else { const mv = o.leve ? 12 : s(t * 12) * 30; pA = [-84 + mv, -9]; pA2 = [-84 - mv, -9]; pV = [78 - mv, -9]; pV2 = [78 + mv, -9]; if (o.leve) { pA = [-150, -150 + s(t * 30) * 3]; } }
  // queue
  const q = s(t * (gal ? 26 : 30)) * (gal ? 26 : 40); tube(c, [[hA[0] - 26, hA[1] - 18], [hA[0] - 78, hA[1] - 34 + q * .3], [hA[0] - 112, hA[1] - 92 + q]], 17, A.f); tube(c, [[hA[0] - 103, hA[1] - 74 + q * .8], [hA[0] - 112, hA[1] - 92 + q]], 15, A.b);
  patte(c, [hV[0] + 6, hV[1] + 8], pV2, 1, A.d, 0); patte(c, [hA[0] + 8, hA[1] + 4], pA2, -1, A.d, 1);
  // corps
  const mx = (hA[0] + hV[0]) / 2, my = (hA[1] + hV[1]) / 2; blob(c, [[hA[0] - 40, hA[1] + 4], [hA[0] - 30, hA[1] - 36], [mx - 10, my - 42 + dos], [hV[0] + 4, hV[1] - 46], [hV[0] + 50, hV[1] - 30], [hV[0] + 48, hV[1] + 22], [hV[0] + 6, hV[1] + 46], [mx, my + 24 + dos * .5], [hA[0] + 6, hA[1] + 36]], A.f);
  blob(c, [[hV[0] + 44, hV[1] - 14], [hV[0] + 42, hV[1] + 20], [hV[0] + 8, hV[1] + 41], [hV[0] - 30, hV[1] + 30], [hV[0] + 12, hV[1] + 16]], A.b, 0); blob(c, [[mx - 34, my - 32 + dos], [mx + 14, my - 36 + dos], [mx + 24, my - 12 + dos], [mx - 20, my - 4 + dos]], A.m, 0);
  patte(c, hA, pA, -1, A.f, 1); patte(c, hV, pV, 1, A.f, 0);
  // cou + collier
  tube(c, [[hV[0] + 22, hV[1] - 16], [tt[0] - 18, tt[1] + 26]], 46, A.f); c.strokeStyle = A.f; c.lineWidth = 46; c.beginPath(); c.moveTo(hV[0] + 12, hV[1] - 8); c.lineTo(hV[0] + 24, hV[1] - 20); c.stroke();
  const cx = lerp(hV[0] + 22, tt[0] - 18, .5), cy = lerp(hV[1] - 16, tt[1] + 26, .5), ca = Math.atan2(tt[1] + 42 - hV[1], tt[0] - 40 - hV[0]) + PI / 2; c.save(); c.translate(cx, cy); c.rotate(ca); c.beginPath(); c.roundRect(-31, -8, 62, 16, 6); c.fillStyle = '#e5342b'; c.fill(); c.strokeStyle = K; c.lineWidth = 4; c.stroke(); c.fillStyle = '#ffd23e'; c.beginPath(); c.arc(26, 14 + s(t * 30) * 2, 9, 0, 7); c.fill(); c.stroke(); c.restore();
  // tête
  c.save(); c.translate(...tt); c.rotate(tr); if (o.regarde) c.scale(-1, 1);
  const ou = o.bouche ?? (.55 + .45 * s(t * 24)), oe = gal ? -18 - s(P + .4) * 22 : pose === 'vole' ? -40 : 14 + s(t * 9) * 4;
  blob(c, [[-22, -32], [-60, -28 + oe * .5], [-82, 2 + oe], [-66, 20 + oe], [-36, 8 + oe * .4], [-12, -8]], A.m); // oreille arrière
  blob(c, [[14, 18], [58, 20 + ou * 8], [70, 24 + ou * 20], [48, 36 + ou * 22], [14, 34 + ou * 10]], A.b); // mâchoire
  if (ou > .2) { blob(c, [[22, 16], [62, 16], [60, 20 + ou * 16], [26, 24 + ou * 10]], '#7c1f22', 0); const lx = gal || pose === 'vole' ? -1 : 0, lg = s(t * 27) * 7; blob(c, lx ? [[44, 20 + ou * 10], [30, 34 + ou * 12], [-8, 40 + lg], [-32, 34 + lg * 1.6], [-28, 50 + lg * 1.6], [0, 58 + lg], [40, 50 + ou * 8], [56, 34 + ou * 8]] : [[42, 20 + ou * 10], [60, 22 + ou * 10], [64, 54 + lg], [52, 68 + lg], [42, 54 + lg]], '#ff7d93', 3.6); }
  blob(c, [[-36, 6], [-38, -28], [-12, -50], [22, -46], [40, -22], [72, -16], [90, -4], [86, 16], [56, 24], [14, 30], [-20, 26]], A.f); blob(c, [[34, -12], [68, -12], [86, -2], [82, 14], [56, 20], [24, 20]], A.b, 0); blob(c, [[74, -22], [94, -18], [98, -4], [84, 2], [72, -8]], A.n, 3);
  c.strokeStyle = K; c.lineWidth = 3.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(84, 2); c.quadraticCurveTo(70, 26, 22, 20); c.stroke();
  for (const [x, r] of [[8, 15], [33, 12]]) { const yy = -29; c.fillStyle = '#fff'; c.strokeStyle = K; c.lineWidth = 3.4; c.beginPath(); c.ellipse(x, yy, r * .86, r * 1.1, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = K; c.beginPath(); c.arc(x + 4 + s(t * 21 + x) * 1.2, yy + 1, r * .5, 0, 7); c.fill(); }
  if (o.lunettes) { c.fillStyle = '#15130f'; for (const [x, w] of [[-8, 30], [26, 25]]) { c.beginPath(); c.roundRect(x, -42, w, 23, 7); c.fill(); } c.strokeStyle = '#15130f'; c.lineWidth = 6; c.beginPath(); c.moveTo(-34, -36); c.lineTo(50, -38); c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(-2, -25); c.lineTo(8, -38); c.moveTo(31, -25); c.lineTo(40, -37); c.stroke(); }
  c.strokeStyle = K; c.lineWidth = 4; c.beginPath(); c.moveTo(-4, -50); c.lineTo(12, -54 - s(t * 13) * 3); c.moveTo(28, -50 - s(t * 13) * 3); c.lineTo(42, -45); c.stroke();
  blob(c, [[-20, -44], [-50, -48 + oe * .6], [-88, -20 + oe], [-80, 8 + oe], [-48, 2 + oe * .5], [-16, -18]], A.m); c.restore(); c.restore();
  const S = o.s || 1, a = o.ang || 0, dx = cx - 8, dy = cy + 110 - 6; return { cou: [o.x + (dx * co(a) - dy * s(a)) * S, o.y + (-saut - 110 + dx * s(a) + dy * co(a)) * S] };
}
export function chat(c, o) { const t = o.t, P = (o.ph || 0) * 2 * PI, N = '#3b3b45', et = s(P), h = Math.max(0, s(P + .6)) * 24; c.save(); c.translate(o.x, o.y); c.scale(o.s || 1, o.s || 1); c.fillStyle = 'rgba(0,0,0,.18)'; c.beginPath(); c.ellipse(0, 3, 90, 6, 0, 0, 7); c.fill(); c.translate(0, -h);
  const a = [-52 - et * 12, -62], v = [48 + et * 12, -66], f = (b, q) => [b + co(P + q) * 62, -7 - Math.max(0, -s(P + q)) * 34 + h]; tube(c, [[a[0] - 12, a[1] - 8], [a[0] - 70, a[1] - 20], [a[0] - 96, a[1] - 78 + s(t * 20) * 12]], 15, N);
  const pt = (b, p, d) => { const [, g] = ik(b, p, 34, 34, d); c.lineCap = 'round'; for (const [w, k] of [[21, K], [12, N]]) { c.strokeStyle = k; c.lineWidth = w; c.beginPath(); c.moveTo(...b); c.lineTo(...g); c.lineTo(...p); c.stroke(); } }; pt(a, f(a[0], 2), -1); pt(v, f(v[0], -.7), 1);
  blob(c, [[a[0] - 24, a[1]], [a[0] - 10, a[1] - 24], [0, -92 - et * 10], [v[0] + 8, v[1] - 26], [v[0] + 26, v[1]], [v[0] + 4, v[1] + 22], [0, -44 - et * 6], [a[0] + 4, a[1] + 20]], N); pt(a, f(a[0], 2.5), -1); pt(v, f(v[0], -.2), 1);
  c.translate(v[0] + 42, v[1] - 42); if (o.regarde) c.scale(-1, 1); for (const x of [-20, 12]) { c.fillStyle = N; c.strokeStyle = K; c.lineWidth = LW; c.beginPath(); c.moveTo(x - 6, -18); c.lineTo(x + 2, -52); c.lineTo(x + 20, -22); c.closePath(); c.fill(); c.stroke(); } blob(c, [[-34, 0], [-28, -24], [0, -33], [28, -24], [37, 0], [24, 22], [0, 28], [-26, 20]], N);
  for (const x of [0, 22]) { c.fillStyle = '#d9f24a'; c.beginPath(); c.ellipse(x, -4, 9, 12, 0, 0, 7); c.fill(); c.lineWidth = 3; c.stroke(); c.fillStyle = K; c.beginPath(); c.arc(x + 2, -3, 3.6, 0, 7); c.fill(); } blob(c, [[6, 11], [22, 11], [20, 22], [10, 22]], '#ff7d93', 3); c.strokeStyle = '#f5f3ee'; c.lineWidth = 2; for (const y of [8, 15]) { c.beginPath(); c.moveTo(24, y); c.lineTo(52, y + (y - 11) * 2); c.moveTo(-6, y); c.lineTo(-38, y + (y - 11) * 2); c.stroke(); } c.restore(); }
