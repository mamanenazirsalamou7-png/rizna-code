// Outils de dessin "fait main" : traits qui vibrent, tracés mis en cache, keyframes.
import { createCanvas, Path2D, GlobalFonts } from '@napi-rs/canvas';
import { fileURLToPath } from 'url';
const F = p => fileURLToPath(new URL('../fonts/' + p, import.meta.url));
GlobalFonts.registerFromPath(F('luckiest-guy-latin-400-normal.woff2'), 'Lucky');
GlobalFonts.registerFromPath(F('lilita-one-latin-400-normal.woff2'), 'Lilita');
export { createCanvas, Path2D };
export const W = 1080, H = 1920, INK = '#1d1613';
export const rnd = n => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t, a, b) => { const x = clamp((t - a) / (b - a)); return x * x * (3 - 2 * x); };
export const pop = (t, a, d = .35) => { const x = clamp((t - a) / d); return x <= 0 ? 0 : 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2; };
export const mix = (c1, c2, t) => { const p = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); const a = p(c1), b = p(c2); return `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], t))).join(',')})`; };
// Interpolation monotone (pas de dépassement, pas d'arrêt à chaque clé)
export function K(t, k) {
  const n = k.length / 2, X = i => k[2 * i], Y = i => k[2 * i + 1];
  if (t <= X(0)) return Y(0); if (t >= X(n - 1)) return Y(n - 1);
  let i = 0; while (t > X(i + 1)) i++;
  const s = j => (Y(j + 1) - Y(j)) / (X(j + 1) - X(j));
  const m = j => { if (j === 0 || j === n - 1) return 0; const a = s(j - 1), b = s(j); return a * b <= 0 ? 0 : 2 * a * b / (a + b); };
  const h = X(i + 1) - X(i), u = (t - X(i)) / h, u2 = u * u, u3 = u2 * u;
  return (2 * u3 - 3 * u2 + 1) * Y(i) + (u3 - 2 * u2 + u) * h * m(i) + (3 * u2 - 2 * u3) * Y(i + 1) + (u3 - u2) * h * m(i + 1);
}
export const G = { boil: 0, t: 0 };
const cache = new Map();
export function P(d, j = 1.2, ph = G.boil) {
  const key = ph + '|' + j + '|' + d; let p = cache.get(key); if (p) return p;
  let i = 0, h = d.length;
  const s = d.replace(/-?\d+(\.\d+)?/g, m => { i++; return (parseFloat(m) + (rnd(i * 3.7 + h + ph * 91) - .5) * 2 * j).toFixed(2); });
  p = new Path2D(s); if (cache.size > 6000) cache.clear(); cache.set(key, p); return p;
}
export function ink(c, d, fill, o = {}) {
  const p = P(d, o.j ?? 1.2);
  if (fill) { c.fillStyle = fill; c.fill(p); }
  if (o.sh) { c.save(); c.clip(p); for (const [dd, col] of o.sh) { c.fillStyle = col; c.fill(P(dd, .5)); } c.restore(); }
  if (o.lw !== 0) { c.strokeStyle = o.stroke || INK; c.lineWidth = o.lw || 5; c.lineJoin = c.lineCap = 'round'; c.stroke(p); }
}
export const DK = 'rgba(20,10,30,.22)', LT = 'rgba(255,255,255,.38)';
export function circ(c, x, y, r, fill, lw = 5, stroke = INK) {
  const w = lw ? (rnd(r + G.boil * 7 + x * .01) - .5) * .02 : 0;
  c.beginPath(); c.ellipse(x, y, r * (1 + w), r * (1 - w), 0, 0, 7);
  if (fill) { c.fillStyle = fill; c.fill(); } if (lw) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
}
export function limb(c, pts, w, col, o = 4.5) {
  c.lineJoin = c.lineCap = 'round';
  const tr = () => { c.beginPath(); c.moveTo(...pts[0]); for (const p of pts.slice(1)) c.lineTo(...p); c.stroke(); };
  c.strokeStyle = INK; c.lineWidth = w + o * 2; tr(); c.strokeStyle = col; c.lineWidth = w; tr();
}
export function ik(a, b, l1, l2, dir) {
  let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; const m = Math.min(d, l1 + l2 - .5);
  const e = [a[0] + dx / d * m, a[1] + dy / d * m], x = (l1 * l1 - l2 * l2 + m * m) / (2 * m), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)) * dir;
  return [a, [a[0] + dx / d * x - dy / d * h, a[1] + dy / d * x + dx / d * h], e];
}
export function txt(c, s, x, y, size, o = {}) {
  if (G.sansTexte) return; // les épisodes sont sans aucun mot à l'image
  c.save(); c.translate(x, y); if (o.rot) c.rotate(o.rot); if (o.sc != null) c.scale(o.sc, o.sc);
  c.font = `${size}px ${o.font || 'Lucky'}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
  if (o.ow !== 0) { c.strokeStyle = o.stroke || INK; c.lineWidth = o.ow || size * .2; c.strokeText(s, 0, size * .07); if (o.drop !== 0) { c.strokeText(s, 0, size * .07 + size * .08); } }
  c.fillStyle = o.fill || '#fff'; c.fillText(s, 0, size * .07); c.restore();
}
