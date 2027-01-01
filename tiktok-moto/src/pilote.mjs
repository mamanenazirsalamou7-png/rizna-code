// Pilote minimaliste : tête ronde sans cou ni visage, corps "haricot", bras souples. Redessiné à la main, entièrement articulé.
import { ik, rnd, G } from './core.mjs';
export const TEINTES = {
  noir: { f: '#18181c', s: '#18181c', l: '#f5f3ee', v: '#f5f3ee' },
  brun: { f: '#ffffff', s: '#6b3f26', l: '#16120f', v: '#16120f', h: '#ffffff' },
  blanc: { f: '#ffffff', s: '#ffffff', l: '#16120f', v: '#16120f' },
};
let LW = 3.6; export const traitPilote = v => { LW = v; };
const j = (k, a = .9) => (rnd(k * 13.7 + G.boil * 31) - .5) * 2 * a;
function tube(c, a, m, b, w, fill, line) { // membre souple
  c.lineCap = c.lineJoin = 'round'; const tr = () => { c.beginPath(); c.moveTo(a[0], a[1]); c.quadraticCurveTo(m[0] + j(m[0]), m[1] + j(m[1]), b[0], b[1]); c.stroke(); };
  c.strokeStyle = line; c.lineWidth = w + LW * 2; tr(); c.strokeStyle = fill; c.lineWidth = w; tr();
}
// contour lissé fermé
function blob(c, p, fill, line) { const n = p.length, q = p.map((v, i) => [v[0] + j(i + v[0]), v[1] + j(i * 3 + v[1])]); c.beginPath(); c.moveTo((q[n - 1][0] + q[0][0]) / 2, (q[n - 1][1] + q[0][1]) / 2); for (let i = 0; i < n; i++) { const a = q[i], b = q[(i + 1) % n]; c.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); } c.closePath(); c.fillStyle = fill; c.fill(); c.strokeStyle = line; c.lineWidth = LW; c.stroke(); }
const mid = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
export function arm(c, sh, h, dir, T) {
  const [, e] = ik(sh, h, 66, 66, dir), m = [e[0] * 1.25 - (sh[0] + h[0]) * .125, e[1] * 1.25 - (sh[1] + h[1]) * .125];
  tube(c, sh, m, h, 13, T.s, T.l); const an = Math.atan2(h[1] - e[1], h[0] - e[0]); c.save(); c.translate(...h); c.rotate(an);
  blob(c, [[-9, -9], [6, -11], [19, -6], [20, 5], [8, 11], [-9, 8]], T.s, T.l); c.beginPath(); c.moveTo(7, -2); c.lineTo(17, -1); c.moveTo(6, 4); c.lineTo(15, 5); c.strokeStyle = T.l; c.lineWidth = 2.4; c.stroke(); c.restore();
  tube(c, sh, mid(sh, m, .35), mid(sh, e, .62), 27, T.f, T.l); // manche courte
}
export function leg(c, hip, f, dir, T, rot = 0) {
  const [, k] = ik(hip, f, 84, 88, dir); tube(c, k, mid(k, f, .5), f, 16, T.s, T.l); tube(c, hip, mid(hip, k, .5), mid(hip, k, .97), 38, T.f, T.l); // short
  c.save(); c.translate(...f); c.rotate(rot); blob(c, [[-16, -10], [2, -15], [22, -7], [42, -2], [45, 10], [20, 13], [-14, 12], [-20, 2]], T.f, T.l); c.beginPath(); c.moveTo(-14, 5); c.lineTo(38, 6); c.strokeStyle = T.l; c.lineWidth = 2.2; c.stroke(); c.restore();
}
export function torso(c, hip, sh, bow, T) { // haricot : dos rond
  const dx = sh[0] - hip[0], dy = sh[1] - hip[1], L = Math.hypot(dx, dy), u = [dx / L, dy / L], n = [u[1], -u[0]]; // n = vers le dos
  const at = (t, o) => { const b = Math.sin(Math.PI * t) * bow; return [hip[0] + dx * t + n[0] * (b + o), hip[1] + dy * t + n[1] * (b + o)]; };
  blob(c, [at(-.2, 16), at(.12, 32), at(.5, 29), at(.9, 27), at(1.17, 10), at(1.16, -12), at(.85, -19), at(.45, -23), at(.08, -26), at(-.2, -12)], T.f, T.l);
}
export function tete(c, x, y, r, T, rot = 0) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(r / 40, r / 40); blob(c, Array.from({ length: 14 }, (_, i) => [Math.cos(i * Math.PI / 7) * 41.5, Math.sin(i * Math.PI / 7) * 41.5]), T.h || T.f, T.l);
  c.beginPath(); c.moveTo(37, 15); c.bezierCurveTo(22, 11, 11, 0, 13, -10); c.bezierCurveTo(17, -17, 28, -8, 40, -7); c.strokeStyle = T.v; c.lineWidth = LW; c.lineJoin = c.lineCap = 'round'; c.stroke(); c.restore(); // marque de visière
}
export function pilote(c, p, T = TEINTES.noir) {
  arm(c, p.sh2 || p.sh, p.h2, p.a2 ?? p.a ?? 1, T); leg(c, p.hip2 || p.hip, p.f2, p.k2 ?? -1, T, p.r2 || 0); torso(c, p.hip, p.sh, p.bow ?? 8, T);
  leg(c, p.hip, p.f, p.k ?? -1, T, p.r || 0); tete(c, p.head[0], p.head[1], p.hr || 40, T, p.hrot || 0); arm(c, p.sh, p.h, p.a ?? 1, T);
}
// Poses (y négatif = vers le haut ; 0 = sol)
export const POSES = {
  debout: { hip: [0, -184], sh: [6, -288], head: [14, -362], h: [34, -170], h2: [-34, -174], a: -1, a2: 1, f: [14, -13], f2: [-26, -13], hip2: [-8, -184], bow: 4 },
  salut: { hip: [0, -184], sh: [4, -288], head: [10, -362], h: [122, -350], h2: [-46, -176], a: -1, a2: 1, f: [18, -13], f2: [-30, -13], hip2: [-8, -184], bow: 4 },
  course: { hip: [-6, -176], sh: [34, -272], head: [60, -342], h: [112, -232], h2: [-44, -206], a: -1, a2: -1, f: [84, -52], r: -.3, f2: [-108, -74], r2: 1.1, bow: 8, hrot: .05 },
  assis: { hip: [0, -140], sh: [18, -240], head: [14, -318], h: [126, -206], h2: [130, -204], a: 1, f: [92, -38], f2: [96, -38], hip2: [4, -140], bow: 12 },
  leve: { hip: [-22, -196], sh: [30, -290], head: [52, -364], h: [132, -222], h2: [136, -220], a: 1, f: [56, -38], f2: [62, -38], bow: 13 },
  sol: { hip: [0, -140], sh: [-94, -168], head: [-148, -214], h: [-142, -12], h2: [22, -216], a: 1, a2: -1, f: [92, -72], f2: [96, -72], r: -.4, r2: -.4, hip2: [4, -140], bow: -12, hrot: -.5 },
};
