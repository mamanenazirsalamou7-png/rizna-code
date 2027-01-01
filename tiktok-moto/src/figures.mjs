// Figures de freestyle partagées (poses, mélange, effets)
import { rnd, smooth, clamp, lerp } from './core.mjs'; import { joints, POIGNEE, PIED } from './motocross.mjs';
const PI = Math.PI, K = '#15130f', m = (v, n) => ((v % n) + n) % n;
// Poses libres. B = repère moto (tourne avec elle), M = repère monde. 67 = sol
const h0 = POIGNEE, p0 = PIED, s = Math.sin;
const P = {
  superman: t => ({ hip: [-8, -268 + s(t * 30) * 4], sh: [92, -240], head: [150, -292], h: h0, h2: h0, f: [-172, -312 + s(t * 34) * 9], f2: [-170, -262 - s(t * 34) * 9], bow: 4, r: 1.5, r2: 1.7, k: 1, k2: 1 }),
  mains: t => ({ hip: [56, -140], sh: [44, -243], head: [44, -320], h: [128, -338 + s(t * 26) * 16], h2: [-38, -338 - s(t * 26) * 16], f: p0, f2: p0, bow: 6, a: -1, a2: 1 }),
  talons: () => ({ hip: [64, -150], sh: [86, -252], head: [80, -328], h: h0, h2: h0, f: [216, -226], f2: [226, -246], bow: 12, r: -.9, r2: -.9, k: -1 }),
  surf: t => ({ hip: [88 + s(t * 9) * 8, -286], sh: [94 - s(t * 9) * 12, -389], head: [98 - s(t * 9) * 20, -464], h: [212, -404 + s(t * 11) * 34], h2: [-24, -404 - s(t * 11) * 34], f: [124, -146], f2: [44, -146], bow: 5, a: -1, a2: 1 }),
  equilibre: t => ({ hip: [196 + s(t * 7) * 10, -404], sh: [205, -300], head: [158, -244], h: h0, h2: h0, f: [180 + s(t * 13) * 46, -566], f2: [212 - s(t * 13) * 52, -562], bow: -6, r: -1.5, r2: -1.5, k: 1, k2: -1, hrot: PI }),
  sieste: t => ({ hip: [58, -142], sh: [-42, -172], head: [-104, -212 + s(t * 6) * 3], h: [-92, -176], h2: [-98, -184], f: [218, -192], f2: [204 + s(t * 14) * 8, -214], bow: -6, r: -1.2, r2: -1.2, k: -1, hrot: -.9, a: -1, a2: -1 }),
  envers: t => ({ hip: [70, -140], sh: [60, -243], head: [54, -320], h: [-38, -318 + s(t * 22) * 34], h2: [-16, -152], f: [-14, -44], f2: [-20, -46], bow: -10, r: -.1, r2: -.1, flip: 1, k: 1, k2: 1, a: 1, a2: -1 }),
};
P.non = t => ({ hip: [56, -140], sh: [40, -243], head: [30 + s(t * 24) * 5, -320], h: [-34 + s(t * 24) * 30, -352], h2: h0, f: p0, f2: p0, bow: 8, a: 1, a2: 1 }); // « non, tu ne passes pas »
const Mo = { // repère monde
  ski: (t, w) => { const g = w([-36, -134]), j = s(t * 40) * 3; return { hip: [g[0] - 168, g[1] + 34 + j], sh: [g[0] - 122, g[1] - 58 + j], head: [g[0] - 104, g[1] - 134 + j], h: g, h2: g, f: [g[0] - 74, 55], f2: [g[0] - 96, 55], bow: 10, r: -.25, r2: -.25, k: -1, k2: -1 }; },
  court: (t, w) => { const g = w(h0), c = t * 21, ft = q => { const u = Math.sin(c + q), v = Math.cos(c + q); return [70 + v * 104, 54 - Math.max(0, u) * 74]; }; return { hip: [66, -126 + Math.abs(s(c)) * -12], sh: [108, -221 + Math.abs(s(c)) * -12], head: [136, -292 + Math.abs(s(c)) * -14], h: g, h2: [60 - Math.cos(c) * 60, -150], f: ft(0), f2: ft(PI), bow: 9, r: -.1 + Math.max(0, -Math.cos(c)) * .9, r2: -.1 + Math.max(0, Math.cos(c)) * .9, k: -1, k2: -1, a2: -1 }; },
  salto: (t, w, u) => { const q = -2 * PI * smooth(u, .1, .86), lift = Math.sin(PI * clamp(u / .96, 0, 1)) * 250, C = [66, -250 - lift], R = ([x, y]) => [C[0] + x * Math.cos(q) - y * Math.sin(q), C[1] + x * Math.sin(q) + y * Math.cos(q)]; return { hip: R([-18, 44]), sh: R([8, -50]), head: R([34, -118]), h: R([56, 20]), h2: R([58, 28]), f: R([44, 74]), f2: R([34, 80]), bow: 14, r: q, r2: q, hrot: q, k: -1, k2: -1 }; },
};
export function calc(E, a, t, u, rt = 0) { const ca = Math.cos(a), sa = Math.sin(a), w = ([x, y]) => [x * ca + y * sa, -x * sa + y * ca]; let q;
  if (P[E.p]) { q = P[E.p](t); for (const n of ['hip', 'sh', 'head', 'h', 'h2', 'f', 'f2']) q[n] = w(q[n]); q.r = (q.r || 0) - a; q.r2 = (q.r2 || 0) - a; q.hrot = (q.hrot || 0) - a * (E.p === 'superman' || E.p === 'sieste' || E.p === 'equilibre' ? 1 : .5); } else if (Mo[E.p]) q = Mo[E.p](t, w, u); else { q = joints(E.p, a - rt, E.o.turn); const cr = Math.cos(rt), sr = Math.sin(rt); for (const n of ['hip', 'sh', 'head', 'h', 'h2', 'f', 'f2']) q[n] = [q[n][0] * cr + q[n][1] * sr, -q[n][0] * sr + q[n][1] * cr]; for (const n of ['bow', 'r2', 'hrot']) q[n] = q[n][0]; q.r2 -= rt; q.hrot -= rt; q.r = -a; if (E.p === 'sol') q.a2 = -1; }
  return { a: 1, a2: 1, k: -1, k2: -1, hrot: 0, r: 0, r2: 0, bow: 8, ...q }; }
export const mixq = (A, B, k) => { const o = { ...(k < .5 ? A : B) }; for (const n of ['hip', 'sh', 'head', 'h', 'h2', 'f', 'f2']) o[n] = [lerp(A[n][0], B[n][0], k), lerp(A[n][1], B[n][1], k)]; for (const n of ['bow', 'hrot', 'r', 'r2']) { let d = B[n] - A[n]; if (n !== 'bow') { d = ((d + PI) % (2 * PI) + 2 * PI) % (2 * PI) - PI; } o[n] = A[n] + d * k; } return o; };
export const trait = (c, x, y, l, w, col, dy = 2) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + l, y + dy); c.stroke(); };
export const nuage = (c, x, y, r, col) => { c.fillStyle = col; c.strokeStyle = K; c.lineWidth = 3; c.beginPath(); for (let i = 0; i < 6; i++) { const q = i * 1.047 + r; c.moveTo(x + Math.cos(q) * r * .6 + r * .5, y + Math.sin(q) * r * .5); c.arc(x + Math.cos(q) * r * .6, y + Math.sin(q) * r * .5, r * .5, 0, 7); } c.stroke(); c.fill(); };
export const etinc = (c, x, y, t, k = 1) => { for (let i = 0; i < 8; i++) { const v = t * 9 + i / 8, g = m(v, 1), q = Math.floor(v) * 5 + i; c.fillStyle = i % 2 ? '#ffb31a' : '#fff3b0'; c.strokeStyle = K; c.lineWidth = 1.6; c.beginPath(); c.arc(x - g * 170 * (.5 + rnd(q)), y - Math.sin(g * 3) * 58 * rnd(q * 3) * k, 6 * (1 - g) + 1.5, 0, 7); c.fill(); c.stroke(); } };
