import { P, ink, circ, limb, ik, txt, INK, DK, LT, G, clamp, lerp, rnd } from './core.mjs';
// ---------- Têtes ----------
const SHELL = 'M -46 -6 C -50 -50 -16 -64 8 -60 C 36 -58 50 -38 48 -20 C 26 -28 -4 -26 -22 -18 C -28 -6 -28 8 -30 18 C -42 16 -46 6 -46 -6 Z';
// Tête de pilote : casque ouvert + visage caricatural. e = cool | happy | wow | smug
export function helmet(c, S, e, look = 0) {
  const t = G.t, fl = Math.sin(t * 26) * 3, fl2 = Math.sin(t * 19 + 1) * 4, wow = e === 'wow', happy = e === 'happy';
  c.save(); if (look < 0) c.scale(-1, 1);
  if (S.who === 'dents') { // afro qui déborde du casque
    for (const [x, y, r] of [[-44, 6, 27], [-54, -20, 25], [-46, 28, 20], [-30, -46, 22]]) circ(c, x + fl * .5, y, r, '#1a1210', 5);
    for (const [x, y, r] of [[-44, 6, 24], [-54, -20, 22], [-34, -8, 30]]) circ(c, x + fl * .5, y, r, '#2a1d18', 0);
  }
  // cou + visage
  limb(c, [[-6, 30], [-10, 52]], 24, S.skin);
  const faceD = S.who === 'tonton' ? 'M -36 -6 C -36 -44 40 -48 46 -8 C 58 10 56 42 26 50 C 0 58 -34 46 -38 20 Z'
    : S.who === 'dents' ? 'M -30 -8 C -32 -46 38 -50 42 -10 C 46 12 48 44 26 54 C 6 60 -22 48 -28 22 Z'
    : 'M -34 -6 C -34 -46 40 -50 44 -8 C 48 12 46 38 24 48 C 0 54 -28 42 -34 18 Z';
  ink(c, faceD, S.skin, { lw: 5, sh: [['M -50 18 C -20 40 20 52 60 36 L 60 70 L -50 70 Z', 'rgba(60,10,10,.22)']] });
  ink(c, 'M -22 0 C -34 -8 -38 16 -24 18 Z', S.skin, { lw: 4 });
  c.fillStyle = 'rgba(255,90,70,.32)'; c.beginPath(); c.ellipse(-4, 20 + fl * .3, 11, 8, 0, 0, 7); c.fill();
  // bouche
  const ang = e === 'angry', sad = e === 'sad';
  if (ang) { ink(c, 'M 0 30 C 12 20 34 20 44 28 L 42 42 C 30 36 14 36 2 43 Z', '#fff', { lw: 4.5 }); ink(c, 'M 12 25 L 13 38 M 23 23 L 23 37 M 34 24 L 33 38', null, { lw: 3 }); }
  else if (sad) ink(c, 'M 2 42 C 10 24 34 24 42 40 C 30 34 14 34 2 42 Z', '#7a1626', { lw: 4.5 });
  else if (S.who === 'dents') {
    if (wow) ink(c, 'M 6 24 C 14 16 38 16 42 26 C 44 50 10 52 6 24 Z', '#7a1626', { lw: 4.5, sh: [['M 0 14 L 50 14 L 50 28 L 0 28 Z', '#fff']] });
    else { ink(c, 'M -8 20 C 10 27 32 26 48 16 C 48 46 8 54 -8 20 Z', '#fff', { lw: 4.5 }); ink(c, 'M 8 25 L 11 41 M 34 23 L 33 40 M -2 32 C 14 38 32 36 44 30', null, { lw: 2.5 }); ink(c, 'M 19 26 L 25 26 L 24 34 L 20 34 Z', '#3a0f12', { lw: 2 }); }
  } else if (S.who === 'fou') {
    ink(c, 'M -4 20 C 10 24 30 24 42 16 C 42 44 8 50 -4 20 Z', '#7a1626', { lw: 4.5, sh: [['M -10 12 L 50 12 L 50 25 L -10 25 Z', '#fff']] });
    if (!wow) { const tx = -34 + fl2 * 1.5, ty = 74 + fl * 2; ink(c, `M 12 32 C 8 48 -8 56 ${tx + 4} ${ty - 14} C ${tx - 16} ${ty - 10} ${tx - 14} ${ty + 12} ${tx + 6} ${ty + 10} C 10 78 34 62 34 30 Z`, '#ff6f91', { lw: 4.5, j: .8 }); ink(c, `M 22 36 C 18 54 4 62 ${tx + 12} ${ty - 2}`, null, { lw: 3, j: .5, stroke: '#c23a62' }); }
  } else {
    if (wow) circ(c, 26, 38, 9, '#7a1626', 4); else ink(c, 'M 4 34 C 14 42 30 42 42 30 C 40 50 12 54 4 34 Z', '#fff', { lw: 4 });
  }
  // yeux
  const specs = S.who === 'dents' && happy; if (specs) for (const x of [8, 34]) circ(c, x, -3, 18, '#eaf7ff', 0);
  const lk = clamp(look < 0 ? .5 : look, -1, 1), bl = (t % 2.3) < .1 && !wow;
  for (const [x, r] of [[8, 14], [33, 12.5]]) {
    const R = r * (wow ? 1.35 : 1) * (S.who === 'fou' && x > 20 ? 1.18 : 1);
    if (happy || bl) { c.strokeStyle = INK; c.lineCap = 'round'; c.lineWidth = 5; c.beginPath(); c.arc(x, 0, r * .75, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); continue; }
    circ(c, x, -4, R, '#fff', 4); const cr = S.who === 'fou' && !wow ? (x > 20 ? -4 : 5) : 3;
    circ(c, x + cr + lk * 2, -3 + (S.who === 'fou' && x > 20 ? -3 : 1), wow ? 3.2 : 5.4, '#15100e', 0); circ(c, x + cr + lk * 2 + 2, -5, 1.8, '#fff', 0);
    if (S.who === 'tonton' && !wow && !ang && !sad) ink(c, `M ${x - r - 2} -4 C ${x - r} -22 ${x + r} -22 ${x + r + 2} -4 Z`, S.skin, { lw: 4 }); // paupières de roi
  }
  if (S.who === 'dents') { for (const x of [8, 34]) circ(c, x, -3, 18, 'rgba(200,235,255,.18)', 5, '#c98a12'); ink(c, 'M -10 -6 L -26 -8', null, { lw: 4 }); }
  const bw = S.who === 'tonton' ? 9 : 6, by = wow ? -32 : -22;
  if (ang) { ink(c, 'M -8 -26 L 20 -11', null, { lw: bw + 2 }); ink(c, 'M 24 -11 L 46 -24', null, { lw: bw + 2 }); }
  else if (sad) { ink(c, 'M -6 -14 C 0 -22 8 -28 16 -29', null, { lw: bw }); ink(c, 'M 28 -29 C 34 -28 40 -22 45 -15', null, { lw: bw }); for (const x of [-4, 47]) { const q = (t * 1.6 + x * .05 + 9) % 1; ink(c, `M ${x} ${-2 + q * 26} C ${x - 15} ${22 + q * 26} ${x + 15} ${22 + q * 26} ${x} ${-2 + q * 26} Z`, '#7fd4ff', { lw: 3, j: .3 }); } }
  else ink(c, `M -4 ${by + 4} C 2 ${by - 4} 12 ${by - 5} 18 ${by}`, null, { lw: bw }); if (!ang && !sad) ink(c, `M 27 ${by} C 33 ${by - 5} 40 ${by - 3} 44 ${by + 3}`, null, { lw: S.who === 'tonton' ? 9 : 6 });
  // nez
  ink(c, S.who === 'tonton' ? 'M 18 6 C 22 -4 34 -4 42 6 C 58 8 58 28 42 28 C 26 32 12 24 18 6 Z' : 'M 20 4 C 28 0 36 2 42 10 C 48 22 34 24 26 21 C 18 20 16 10 20 4 Z', S.nose, { lw: 4 });
  if (S.who === 'tonton') ink(c, `M 28 27 C 12 18 -8 24 -20 ${34 + fl} C -34 ${40 + fl2} -46 ${28 + fl2} -52 ${18 + fl2 * 1.5} C -54 ${48 + fl2} -26 56 -6 48 C 8 48 20 44 30 36 C 38 46 54 44 ${64 + fl} ${28 + fl} C 58 30 44 20 28 27 Z`, '#2a1a14', { lw: 4.5, sh: [['M -40 34 C -20 38 4 30 24 28 L 24 32 C 4 36 -20 44 -40 40 Z', 'rgba(255,255,255,.25)']] });
  
  // casque
  c.save(); if (S.who === 'tonton') { c.translate(2, -16); c.scale(.86, .86); }
  if (S.spikes) for (let i = 0; i < 5; i++) { c.save(); c.translate(0, -12); c.rotate(-2.5 + i * .4); ink(c, 'M 44 -8 L 70 0 L 44 8 Z', '#ffd83a', { lw: 4 }); c.restore(); }
  ink(c, SHELL, S.helmet, { lw: 5, sh: [['M -60 0 L -20 -10 L -20 40 L -60 40 Z', DK], ['M -34 -30 C -22 -50 -4 -54 6 -53 C -8 -46 -20 -38 -24 -24 Z', LT], ['M 2 -70 L 16 -70 L 20 -10 L 6 -10 Z', S.accent]] });
  if (S.peak) { ink(c, 'M 4 -60 C 30 -66 62 -56 80 -38 L 72 -32 C 52 -44 28 -44 12 -42 Z', S.accent, { lw: 4.5 }); ink(c, 'M -26 -30 C 0 -44 34 -44 50 -32 L 50 -20 C 30 -30 0 -30 -26 -16 Z', '#ffd83a', { lw: 4.5 }); }
  else ink(c, 'M 8 -36 C 28 -40 50 -34 60 -22 L 48 -18 C 32 -26 20 -28 6 -26 Z', S.accent === '#ffffff' ? '#8e0f18' : S.accent, { lw: 4.5 });
  c.restore(); c.restore();
}
export function face(c, x, y, r, o = {}) { // passagers
  c.save(); c.translate(x, y); c.scale(r / 34, r / 34); if (o.flip) c.scale(-1, 1); c.rotate(o.rot || 0);
  ink(c, 'M -34 60 C -34 26 -14 24 0 24 C 14 24 34 26 34 60 Z', o.shirt || '#e8574a', { lw: 4.5 });
  if (o.scarf) ink(c, 'M -36 -2 C -46 -50 -10 -62 2 -56 C 22 -66 44 -40 34 -4 Z', o.scarf, { lw: 4.5 });
  ink(c, 'M -30 0 C -32 -36 32 -36 31 0 C 32 38 -28 38 -30 0 Z', o.skin || '#7a4a2e', { lw: 4.5 });
  if (o.hair) ink(c, 'M -33 -4 C -38 -46 38 -46 33 -4 C 22 -22 -18 -24 -33 -4 Z', o.hair, { lw: 4 });
  if (o.scarf) ink(c, 'M -33 -6 C -28 -34 28 -34 33 -6 C 16 -20 -16 -20 -33 -6 Z', o.scarf, { lw: 4 });
  if (o.cap) ink(c, 'M -34 -6 C -36 -44 32 -44 33 -10 L 56 -6 L 54 2 C 30 -10 -10 -10 -34 -6 Z', o.cap, { lw: 4.5 });
  const wow = o.e === 'wow';
  for (const ex of [4, 21]) { circ(c, ex, -4, wow ? 9 : 7.5, '#fff', 2.5); circ(c, ex + (o.look ?? 2), -3, wow ? 2.6 : 3.8, '#111', 0); }
  if (wow) { c.fillStyle = '#3a0f12'; c.beginPath(); c.ellipse(13, 17, 7, 9, 0, 0, 7); c.fill(); c.lineWidth = 3; c.strokeStyle = INK; c.stroke(); }
  else ink(c, 'M 0 11 C 8 14 20 14 26 9 C 24 26 4 28 0 11 Z', '#fff', { lw: 3 });
  c.restore();
}
export function goat(c, x, y, s, o = {}) { // la mascotte : chèvre à lunettes
  c.save(); c.translate(x, y); c.scale(s, s); c.rotate(o.rot || 0);
  const br = '#8a5a3a', wh = '#fff8ea', sit = o.sit;
  if (!sit) for (const lx of [-46, -30, 26, 42]) limb(c, [[lx, -40], [lx + (o.air ? Math.sin(G.t * 40 + lx) * 16 : 0), 0]], 9, lx % 4 ? wh : '#e6dcc8', 4);
  else { limb(c, [[-20, -14], [22, -2], [34, 12]], 12, wh, 4); }
  c.save(); c.translate(sit ? 26 : 52, -98); ink(c, 'M -30 34 L -18 -8 L 16 -4 L 4 44 Z', wh, { lw: 4.5 }); c.restore();
  ink(c, sit ? 'M -40 0 C -52 -40 -20 -90 6 -96 L 34 -78 C 40 -40 30 -4 12 4 Z' : 'M -58 -56 C -58 -88 -20 -86 10 -84 C 46 -90 58 -70 54 -46 C 40 -28 -40 -26 -56 -38 Z', wh,
    { sh: [[sit ? 'M -60 -30 C -30 -40 -10 -20 -16 20 L -70 20 Z' : 'M -40 -90 C -10 -92 0 -60 -24 -52 C -44 -50 -50 -70 -40 -90 Z', br]] });
  if (!sit) ink(c, 'M -56 -72 L -76 -88 L -62 -58 Z', br, { lw: 4 });
  c.save(); c.translate(sit ? 26 : 52, -98); c.rotate((o.head || 0));
  ink(c, 'M -10 -24 C -18 -56 -40 -58 -48 -50 C -34 -48 -28 -34 -24 -18 Z', '#5d5348', { lw: 4 });
  ink(c, 'M -20 -16 C -46 -20 -52 -4 -50 4 C -38 4 -28 0 -20 -4 Z', br, { lw: 4 });
  ink(c, 'M -22 -10 C -18 -32 16 -32 26 -18 L 54 0 C 60 14 48 22 36 20 L 4 20 C -14 18 -24 6 -22 -10 Z', wh, { lw: 4.5 });
  if (o.bleat) ink(c, 'M 24 12 L 52 10 C 52 34 34 36 24 26 Z', '#8e2430', { lw: 4 });
  ink(c, 'M 20 20 L 30 44 L 36 20 Z', br, { lw: 4 });
  circ(c, 48, 6, 2.5, INK, 0);
  ink(c, 'M -6 -20 L 34 -16 C 36 0 18 4 14 -8 C 10 4 -8 0 -6 -20 Z', '#15151c', { lw: 3.5 });
  c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, -13); c.lineTo(5, -8); c.moveTo(20, -11); c.lineTo(25, -6); c.stroke();
  c.restore(); c.restore();
}
// ---------- Roues ----------
export function wheel(c, x, y, r, rot, o = {}) {
  c.save(); c.translate(x, y); circ(c, 0, 0, r, '#26242a', 5);
  if (o.knob) { c.rotate(rot); c.fillStyle = INK; for (let i = 0; i < 18; i++) { c.rotate(Math.PI / 9); c.fillRect(r - 2, -4, 7, 8); } c.rotate(-rot); }
  c.strokeStyle = 'rgba(255,255,255,.16)'; c.lineWidth = 4; c.beginPath(); c.arc(0, 0, r * .87, 3.6, 5.2); c.stroke();
  circ(c, 0, 0, r * .7, o.bg || '#6a6670', 4.5); circ(c, 0, 0, r * .66, null, r * .09, o.rim || '#e33');
  c.save(); c.rotate(rot); const n = o.n || 5; c.strokeStyle = o.rim || '#e33'; c.lineCap = 'round';
  if (o.spokes) { c.strokeStyle = '#ded9d0'; c.lineWidth = 2.4; for (let i = 0; i < 12; i++) { c.rotate(Math.PI / 6); c.beginPath(); c.moveTo(6, 6); c.lineTo(r * .62, 0); c.stroke(); } }
  else for (let g = 0; g < 3; g++) { c.save(); c.rotate(-g * .16); c.globalAlpha = [1, .45, .2][g]; for (let i = 0; i < n; i++) { c.rotate(Math.PI * 2 / n); c.lineWidth = r * .13; c.beginPath(); c.moveTo(r * .12, 0); c.lineTo(r * .62, 0); c.stroke(); } c.restore(); }
  c.restore();
  c.fillStyle = 'rgba(255,255,255,.13)'; c.beginPath(); c.arc(0, 0, r * .62, rot * .3, rot * .3 + 1.1); c.lineTo(0, 0); c.fill();
  if (!o.car) circ(c, 0, 0, r * .34, '#c9c6c2', 3); circ(c, 0, 0, r * .16, '#3c3a42', 3.5); c.restore();
}
// ---------- Motos (origine = axe de la roue arrière, avant à x=300) ----------
export const STY = {
  red: { kind: 'sport', body: '#e4202c', accent: '#ffffff', rim: '#ffce2e', helmet: '#e4202c', jacket: '#e4202c', pants: '#2b2d3a', who: 'tonton', skin: '#b87a50', nose: '#cb8c60', tw: 70 },
  green: { kind: 'naked', body: '#2bd158', accent: '#17181f', rim: '#2bd158', helmet: '#2bd158', jacket: '#23262f', pants: '#4d63a8', who: 'dents', skin: '#5d3420', nose: '#6d4029', tw: 36 },
  orange: { kind: 'cross', body: '#ff7a12', accent: '#1f5fd8', rim: '#1f5fd8', helmet: '#ff7a12', jacket: '#1f5fd8', pants: '#ff7a12', peak: true, who: 'fou', skin: '#7a4a2e', nose: '#8a5636', tw: 44 },
};
const HAND = { sport: [216, -150], naked: [204, -182], cross: [200, -196], moped: [196, -176] };
function flame(c, x, y, rot, s) {
  if (s <= 0) return; c.save(); c.translate(x, y); c.rotate(rot); const k = s * (0.8 + rnd(Math.floor(G.t * 30)) * .5); c.scale(k, k);
  ink(c, 'M 0 -14 C -40 -34 -60 -10 -112 -6 C -76 4 -90 14 -58 14 C -40 26 -16 22 0 14 Z', '#ff7a12', { lw: 4, stroke: '#a32a08', j: 3 });
  c.fillStyle = '#ffe14a'; c.fill(P('M 0 -8 C -26 -16 -38 -4 -66 0 C -42 6 -24 14 0 8 Z', 2)); c.restore();
}
const pipe = (c, pts, w = 13, col = '#b9b2a6') => limb(c, pts, w, col, 4);
function back(c, S, rot) {
  if (S.kind === 'cross') { limb(c, [[300, 0], [236, -178]], 13, '#e9e6e0'); limb(c, [[0, 0], [112, -28]], 17, '#c9c6c2'); }
  else { limb(c, [[300, 0], [S.kind === 'sport' ? 250 : 240, -142]], 16, S.kind === 'sport' ? '#ffce2e' : '#ffb52e'); limb(c, [[0, 0], [112, -28]], 20, '#4a4854'); }
  const r = S.kind === 'cross' ? { spokes: 1, knob: 1 } : {};
  wheel(c, 0, 0, S.kind === 'cross' ? 64 : 66, rot, { rim: S.rim, ...r }); wheel(c, 300, 0, S.kind === 'cross' ? 72 : 66, rot * 1.02 + 1, { rim: S.rim, ...r });
  limb(c, [[6, 2], [108, -20]], 11, S.kind === 'cross' ? '#d8d5cf' : '#6d6a78', 4);
  c.strokeStyle = '#d8b65a'; c.lineWidth = 3; c.setLineDash([5, 4]); c.beginPath(); c.moveTo(0, -20); c.lineTo(108, -30); c.moveTo(0, 20); c.lineTo(108, -8); c.stroke(); c.setLineDash([]);
}
function engine(c) {
  ink(c, 'M 92 -96 L 196 -104 L 214 -44 L 196 14 C 170 32 120 30 98 10 L 84 -34 Z', '#4a4854', { sh: [['M 80 -10 L 220 -20 L 220 40 L 80 40 Z', DK]] });
  for (let i = 0; i < 4; i++) ink(c, `M ${142 + i} ${-88 + i * 12} L ${196 + i * 2} ${-94 + i * 12}`, null, { lw: 4 });
  circ(c, 126, -14, 25, '#8d8996', 4.5); circ(c, 126, -14, 13, '#c9c6c2', 3.5); circ(c, 172, -10, 15, '#77737f', 4);
}
function body(c, S, fl) {
  const A = S.accent, B = S.body;
  if (S.kind === 'sport') {
    engine(c); pipe(c, [[190, 8], [150, 34], [70, 26]], 13); ink(c, 'M 66 14 L -26 -30 L -40 -8 L 58 40 Z', '#3a3842', { sh: [['M -40 -30 L 70 14 L 68 20 L -40 -20 Z', LT]] }); flame(c, -36, -20, .42, fl);
    ink(c, 'M 122 -96 L 44 -112 L -46 -164 L -30 -128 L 26 -90 L 100 -78 Z', B, { sh: [['M -40 -140 L 30 -96 L 120 -86 L 120 -60 L -40 -100 Z', DK]] });
    ink(c, 'M 120 -108 L 44 -120 L 30 -128 L 60 -134 L 122 -122 Z', '#23222a', { lw: 4 }); ink(c, 'M -46 -164 L -34 -138 L -22 -140 L -30 -156 Z', '#ff4d4d', { lw: 3.5 });
    ink(c, 'M 108 -108 C 112 -166 172 -184 214 -150 L 208 -100 L 116 -92 Z', B, { sh: [['M 100 -112 L 220 -126 L 220 -80 L 100 -80 Z', DK], ['M 126 -140 C 138 -162 164 -166 184 -160 L 176 -152 C 158 -156 142 -150 134 -134 Z', LT]] });
    ink(c, 'M 148 -88 C 140 -20 156 30 216 26 C 236 6 246 -34 262 -56 L 300 -98 C 306 -116 300 -132 282 -142 L 246 -158 C 216 -160 196 -140 188 -112 Z', B, { sh: [['M 150 -20 L 260 -60 L 230 40 L 140 40 Z', DK]] });
    ink(c, 'M 168 -76 L 252 -120 L 236 -84 L 196 -58 L 214 -52 L 176 -14 L 184 -48 L 160 -48 Z', A, { lw: 3.5 });
    ink(c, 'M 262 -132 L 300 -118 L 298 -104 L 270 -112 Z', '#fff6c4', { lw: 4 }); ink(c, 'M 280 -144 C 262 -186 232 -198 214 -192 L 226 -152 Z', 'rgba(140,215,255,.75)', { lw: 4 });
    ink(c, 'M 236 -46 C 262 -88 330 -88 358 -50 C 322 -72 280 -72 250 -34 Z', B, { lw: 4.5 });
  } else if (S.kind === 'naked') {
    engine(c); pipe(c, [[196, -30], [204, 22], [150, 34], [84, 20]], 14, '#d8a24a'); ink(c, 'M 88 4 L 6 -26 L -4 2 L 80 34 Z', '#c9c6c2', { sh: [['M 0 0 L 90 34 L 80 44 L -10 14 Z', DK]] }); flame(c, 0, -14, .36, fl);
    limb(c, [[96, -30], [120, -104], [226, -128]], 9, B, 4); limb(c, [[120, -104], [170, -50], [226, -128]], 9, B, 4);
    ink(c, 'M 126 -112 L 40 -122 L -40 -150 L -26 -124 L 30 -94 L 118 -92 Z', '#23222a'); ink(c, 'M 96 -96 L 30 -100 L -22 -128 L 36 -116 L 104 -112 Z', B, { lw: 4 }); limb(c, [[-28, -130], [-62, -84]], 7, '#23222a', 3); ink(c, 'M -76 -92 L -52 -84 L -58 -58 L -82 -66 Z', '#ffd83a', { lw: 3.5 });
    ink(c, 'M 104 -110 C 108 -176 186 -190 222 -158 L 230 -120 L 196 -100 L 118 -96 Z', B, { sh: [['M 100 -116 L 240 -136 L 230 -80 L 100 -80 Z', DK], ['M 124 -146 C 140 -168 170 -170 196 -162 L 186 -154 C 164 -160 142 -152 132 -138 Z', LT]] });
    ink(c, 'M 150 -150 L 206 -146 L 172 -128 L 196 -120 L 146 -106 L 162 -126 L 138 -130 Z', A, { lw: 3 });
    ink(c, 'M 230 -166 L 268 -156 C 282 -140 274 -116 256 -110 L 236 -120 Z', '#23222a', { lw: 4.5 }); circ(c, 264, -134, 15, '#fff6c4', 4);
    ink(c, 'M 252 -56 C 276 -84 326 -84 346 -56 C 316 -72 284 -70 262 -44 Z', '#23222a', { lw: 4 });
  } else {
    engine(c); pipe(c, [[196, -60], [220, -10], [170, 26], [120, 10], [90, -60]], 15, '#c9c6c2'); ink(c, 'M 96 -84 L -22 -124 L -30 -100 L 88 -56 Z', '#c9c6c2', { sh: [['M -30 -108 L 90 -66 L 88 -50 L -30 -94 Z', DK]] }); flame(c, -28, -112, .34, fl);
    ink(c, 'M 116 -128 L 20 -148 L -76 -176 L -58 -156 L 6 -118 L 100 -84 Z', B, { sh: [['M -60 -160 L 110 -110 L 100 -80 L -10 -120 Z', DK]] });
    ink(c, 'M 158 -150 L 20 -160 L 6 -150 L 60 -138 L 150 -132 Z', A, { lw: 4.5 }); ink(c, 'M 46 -128 L 104 -116 L 90 -84 L 40 -104 Z', '#fff', { lw: 4 }); txt(c, '3', 72, -108, 32, { ow: 0, fill: INK });
    ink(c, 'M 122 -134 C 150 -166 196 -172 218 -160 L 252 -128 L 214 -70 L 182 -66 L 150 -104 Z', B, { sh: [['M 150 -110 L 240 -130 L 210 -60 L 170 -60 Z', DK], ['M 146 -140 C 166 -158 190 -160 206 -156 L 196 -148 C 178 -152 162 -146 152 -134 Z', LT]] }); ink(c, 'M 176 -144 L 236 -132 L 206 -90 Z', A, { lw: 3.5 });
    ink(c, 'M 236 -148 C 276 -150 330 -142 372 -104 C 326 -122 280 -122 244 -120 Z', B, { lw: 4.5 }); ink(c, 'M 224 -196 L 258 -188 L 262 -142 L 236 -138 Z', '#fff', { lw: 4.5 }); txt(c, '3', 245, -166, 30, { ow: 0, fill: INK });
  }
  const h = HAND[S.kind]; limb(c, [[h[0] + 22, h[1] + 12], [h[0] - 6, h[1] - 2]], 9, '#33313a', 3.5);
}
// Pilote en IK, dans le repère de la moto
function rider(c, S, o, front) {
  const H = HAND[S.kind], st = o.stand || 0, a = o.ang || 0, wob = Math.sin(G.t * 9 + S.kind.length) * 2;
  const hip = [lerp(66, 74, st), lerp(-146, -212, st) + wob]; let ta = lerp(S.kind === 'sport' ? .72 : .42, .95, st) + a * .24 * (1 - st);
  const free = o.hands && o.hands !== 'bars'; if (free) ta = .1 + a * .5;
  let sh = [hip[0] + Math.sin(ta) * 98, hip[1] - Math.cos(ta) * 98];
  if (!free) { const d = Math.hypot(H[0] - sh[0], H[1] - sh[1]); if (d > 124) { const k = (d - 124) / d; sh = [sh[0] + (H[0] - sh[0]) * k, sh[1] + (H[1] - sh[1]) * k]; } }
  const foot = [104, -16];
  const leg = (f, w, col, dir = -1) => { const L = ik(hip, f, 80, 80, dir); limb(c, L, w, col); const e = L[2]; ink(c, `M ${e[0] - 16} ${e[1] - 8} L ${e[0] + 10} ${e[1] - 10} L ${e[0] + 30} ${e[1] + 6} L ${e[0] + 28} ${e[1] + 13} L ${e[0] - 16} ${e[1] + 12} Z`, '#2a2830', { lw: 4.5 }); };
  const wl = (x, y) => [sh[0] + x * Math.cos(a) - y * Math.sin(a), sh[1] + x * Math.sin(a) + y * Math.cos(a)], AL = free ? 72 : 62;
  const ha = o.hands === 'up' ? [wl(34 + Math.sin(G.t * 13) * 20, -140), wl(98 - Math.sin(G.t * 13) * 16, -100)] : o.hands === 'cross' ? [[sh[0] + 34, sh[1] + 62], [sh[0] + 52, sh[1] + 44]] : o.hands === 'point' ? [[sh[0] + 86, sh[1] - 60], H] : [H, H];
  const arm = (h, col) => { const A = ik(sh.map((v, i) => v + (i ? 10 : 0)), h, AL, AL, 1); limb(c, A, 21, col); circ(c, ...A[2], 14, '#2a2830', 4.5); };
  const Sh = '#00000000';
  if (!front) { arm(ha[1], S.jacket2 || S.jacket); if (o.legOut) leg([-70, -170 - 20 * Math.sin(G.t * 5)], 27, S.pants, 1); return; }
  limb(c, [hip, [lerp(hip[0], sh[0], .5) - 8, lerp(hip[1], sh[1], .5)], sh], S.tw, S.jacket);
  if (S.who === 'tonton') { const q = Math.sin(G.t * 21) * 3, bx = lerp(hip[0], sh[0], .32) + 14, by = lerp(hip[1], sh[1], .32); ink(c, `M ${bx - 34} ${by - 40} C ${bx + 20} ${by - 44} ${bx + 46 + q} ${by - 14} ${bx + 36} ${by + 20 + q} C ${bx + 20} ${by + 40} ${bx - 20} ${by + 40} ${bx - 34} ${by + 26}`, S.jacket, { lw: 5, j: .8 }); ink(c, `M ${bx + 34} ${by + 8 + q} C ${bx + 24} ${by + 40} ${bx - 10} ${by + 42} ${bx - 26} ${by + 32} C ${bx - 6} ${by + 26} ${bx + 14} ${by + 20} ${bx + 34} ${by + 8 + q} Z`, S.skin, { lw: 4.5, j: .8 }); circ(c, bx + 14, by + 28 + q, 3, INK, 0); }
  c.lineCap = 'round'; c.strokeStyle = S.accent === '#17181f' ? S.body : S.accent; c.lineWidth = 9; c.beginPath(); c.moveTo(lerp(hip[0], sh[0], .35) - 14, lerp(hip[1], sh[1], .35)); c.lineTo(lerp(hip[0], sh[0], .8) - 12, lerp(hip[1], sh[1], .8)); c.stroke();
  leg(foot, 29, S.pants);
  c.save(); c.translate(sh[0] + 14 * Math.sin(ta + .2) + 4, sh[1] - 60); c.rotate(clamp(a * .8, 0, 1.2) + (o.nod || 0)); c.scale(1.3, 1.3); helmet(c, S, o.eyes, o.look); c.restore();
  arm(ha[0], S.jacket);
}
export function bike(c, o) { // o: x,y(sol),s,ang(rad),rot,sty + pose
  const S = o.sty, r = 66; c.save(); c.translate(o.x, o.y); c.scale(o.s, o.s);
  const hop = o.hop || 0; const sh = 150 * Math.cos(o.ang); c.fillStyle = `rgba(20,10,20,${.32 * (1 - hop / 260)})`; c.beginPath(); c.ellipse(sh, 4, 90 + Math.abs(sh) * 1.15, 15, 0, 0, 7); c.fill();
  c.translate(0, -r - hop); c.rotate(-o.ang); if (!o.norider) rider(c, S, o, false); back(c, S, o.rot); body(c, S, o.flame || 0); if (!o.norider) rider(c, S, o, true); c.restore();
}
export function runner(c, o) { // pilote tombé qui court derrière sa moto (mains -> o.hold en coords locales)
  const S = o.sty, p = G.t * 26; c.save(); c.translate(o.x, o.y); c.scale(o.s, o.s); if (!o.air) { c.fillStyle = 'rgba(20,10,20,.28)'; c.beginPath(); c.ellipse(0, 4, 74, 13, 0, 0, 7); c.fill(); }
  const b = -Math.abs(Math.sin(p)) * 14, hip = [0, -138 + b], sh = [40, -226 + b];
  const leg = (q, col) => { const f = [Math.cos(q) * 78, -14 - Math.max(0, Math.sin(q)) * 74]; const L = ik(hip, f, 78, 78, -1); limb(c, L, 28, col); const e = L[2]; ink(c, `M ${e[0] - 14} ${e[1] - 8} L ${e[0] + 28} ${e[1] - 4} L ${e[0] + 28} ${e[1] + 12} L ${e[0] - 14} ${e[1] + 12} Z`, '#2a2830', { lw: 4.5, j: .8 }); };
  leg(p + Math.PI, S.pants); const A = ik(sh, o.hold, 74, 74, 1); limb(c, A, 21, S.jacket); limb(c, [hip, sh], 46, S.jacket); leg(p, S.pants);
  c.save(); c.translate(sh[0] + 14, sh[1] - 60); c.rotate(.1 * Math.sin(p)); c.scale(1.3, 1.3); helmet(c, S, 'wow', 1); c.restore();
  const A2 = ik([sh[0] - 4, sh[1] + 14], [o.hold[0], o.hold[1] + 12], 74, 74, 1); limb(c, A2, 21, S.jacket); circ(c, ...A2[2], 14, '#2a2830', 4.5); c.restore();
}
// ---------- Mamie + mobylette ----------
export function mamieHead(c, shades, e) {
  const w = Math.sin(G.t * 13) * 10, o = { shades };
  ink(c, `M -30 -2 C -44 -10 -54 ${-14 + w} -72 ${-6 + w} C -60 ${4 - w * .5} -48 14 -30 14 Z`, '#ffb703', { lw: 4.5 });
  ink(c, 'M -28 2 C -32 -30 34 -32 36 -2 C 42 6 46 12 38 16 C 38 40 -20 46 -28 2 Z', '#6d4029', { lw: 5 });
  ink(c, 'M -38 10 C -48 -44 0 -56 22 -44 C 36 -38 42 -26 40 -16 C 16 -22 -6 -16 -10 14 C -14 34 -30 34 -38 10 Z', '#ff4f8b', { sh: [['M -30 -22 C -20 -40 -4 -42 4 -42 C -8 -36 -18 -28 -20 -12 Z', LT]] });
  for (let i = 0; i < 5; i++) circ(c, -14 + Math.cos(i * 1.257) * 9, -20 + Math.sin(i * 1.257) * 9, 6.5, '#fff', 2.5); circ(c, -14, -20, 5, '#ffce2e', 2.5);
  const gl = o.shades; for (const x of [10, 30]) { circ(c, x, -2 + (gl ? 0 : 5), 11, gl ? '#15151c' : 'rgba(220,240,255,.95)', 4, gl ? INK : '#c99a1a'); if (!gl) { if (e === 'happy') { c.strokeStyle = INK; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); c.arc(x + 1, 7, 6, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); } else circ(c, x + 3, e === 'angry' ? 7 : 5, e === 'wow' ? 2.4 : 3.8, '#111', 0); if (e === 'angry') ink(c, x < 20 ? 'M -2 -13 L 18 -3' : 'M 24 -3 L 42 -12', null, { lw: 7, stroke: '#d9d4cc' }); } else { c.strokeStyle = '#fff'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 5, -4); c.lineTo(x, 2); c.stroke(); } }
  if (e === 'wow') circ(c, 22, 28, 7, '#7a1626', 3.5); else if (e === 'angry') { ink(c, 'M 8 30 C 16 20 28 20 34 26 L 32 34 C 24 29 16 30 10 36 Z', '#fff', { lw: 3.5 }); ink(c, 'M 18 24 L 18 31 M 26 23 L 26 31', null, { lw: 2.5 }); } else if (e === 'happy') { ink(c, 'M 6 18 C 16 24 28 22 36 14 C 36 38 10 42 6 18 Z', '#7a1626', { lw: 3.5 }); ink(c, 'M 20 21 L 28 20 L 27 28 L 21 28 Z', '#fff', { lw: 2.5 }); } else ink(c, gl ? 'M 10 20 C 18 26 28 24 34 16 C 34 32 14 34 10 20 Z' : 'M 14 24 C 20 27 28 26 32 22', gl ? '#fff' : null, { lw: 3.5 });
  c.strokeStyle = 'rgba(40,15,8,.6)'; c.lineWidth = 2.5; c.beginPath(); c.moveTo(-4, 14); c.lineTo(-10, 20); c.moveTo(-2, 20); c.lineTo(-7, 26); c.stroke();
}
export function mamie(c, o) {
  const a = o.ang, t = G.t; c.save(); c.translate(o.x, o.y); c.scale(o.s, o.s); const sx = 130 * Math.cos(a); c.fillStyle = 'rgba(20,10,20,.32)'; c.beginPath(); c.ellipse(sx, 4, 90 + sx, 15, 0, 0, 7); c.fill();
  c.translate(0, -60 - (o.hop || 0)); c.rotate(-a);
  goat(c, -42, -126, 1.12, { sit: 1, head: a * .7 + Math.sin(t * 7) * .06, bleat: o.bleat });
  limb(c, [[264, 0], [206, -150]], 14, '#e9e6e0'); wheel(c, 0, 0, 58, o.rot, { spokes: 1, rim: '#f3f0ea' }); wheel(c, 264, 0, 58, o.rot + 1, { spokes: 1, rim: '#f3f0ea' });
  pipe(c, [[120, 0], [90, 24], [30, 22]], 12); ink(c, 'M 40 8 L -50 10 L -50 34 L 40 36 Z', '#c9c6c2'); flame(c, -50, 22, 0, (o.flame || 0) * 1.5);
  ink(c, 'M 78 -46 L 142 -46 L 156 -6 L 128 18 L 84 14 Z', '#5a5664'); circ(c, 112, -12, 20, '#a9a5b0', 4.5);
  ink(c, 'M -62 -40 C -40 -96 30 -98 60 -70 L 50 -52 C 16 -74 -24 -70 -46 -32 Z', '#18b8b0', { lw: 5 });
  ink(c, 'M 30 -92 C 70 -60 110 -56 150 -62 C 176 -76 186 -110 196 -146 L 218 -140 C 214 -84 190 -36 150 -30 L 70 -30 C 40 -40 20 -60 10 -80 Z', '#18b8b0', { sh: [['M 20 -60 C 80 -30 170 -40 216 -120 L 220 -20 L 20 -20 Z', DK]] });
  ink(c, 'M 6 -112 C 30 -122 80 -120 98 -108 L 84 -92 L 14 -92 Z', '#5b2d1c'); ink(c, 'M -72 -116 L 14 -116 L 14 -106 L -72 -106 Z', '#8d8996', { lw: 4 });
  ink(c, 'M 232 -46 C 250 -78 300 -70 318 -34 C 290 -52 262 -50 244 -34 Z', '#18b8b0', { lw: 4.5 });
  ink(c, 'M 212 -138 L 292 -142 L 282 -84 L 226 -82 Z', '#c98a4b', { sh: [['M 210 -110 L 292 -112 L 282 -80 L 220 -80 Z', DK]] }); for (let i = 0; i < 4; i++) ink(c, `M ${228 + i * 16} -138 L ${234 + i * 13} -84`, null, { lw: 3 });
  for (const [x, y, k] of [[232, -150, '#ff8a1f'], [256, -156, '#e63946'], [278, -150, '#ff8a1f']]) circ(c, x, y, 14, k, 4); ink(c, 'M 240 -160 C 236 -192 256 -200 268 -190 C 262 -182 254 -170 252 -158 Z', '#3fae49', { lw: 4 });
  // Mamie, boubou en wax
  const w = Math.sin(t * 13) * 10, wax = '#7b2cbf';
  const drs = `M 40 -118 C 20 -170 40 -224 74 -232 C 112 -236 126 -196 124 -160 C 160 -150 178 -120 174 -84 L 152 -40 C 120 -36 96 -48 90 -66 C 60 -84 30 -90 ${-6 + w} ${-86 - w} C 10 -100 26 -108 40 -118 Z`;
  ink(c, drs, wax, { j: 1 }); c.save(); c.clip(P(drs, .3)); for (let i = 0; i < 14; i++) { const x = 10 + rnd(i * 5 + 2) * 160, y = -230 + (i * 37) % 196; circ(c, x, y, 13, '#ffb703', 0); circ(c, x, y, 7, '#e63946', 0); } c.restore();
  ink(c, 'M 150 -46 L 178 -44 L 186 -30 L 148 -28 Z', '#e63946', { lw: 4.5 });
  c.save(); c.translate(96, -276); c.rotate(clamp(a * .7, 0, 1.1) + (o.nod || 0)); c.scale(1.45, 1.45);
  mamieHead(c, o.shades); c.restore();
  const wave = o.wave, A = ik([84, -210], wave ? [200, -292 + Math.sin(t * 16) * 22] : [192, -172], wave ? 74 : 58, wave ? 74 : 62, 1); limb(c, A, 20, wax); circ(c, ...A[2], 12, '#6d4029', 4.5); limb(c, [[214, -146], [186, -172]], 9, '#33313a', 3.5); c.restore();
}
// ---------- Véhicules (origine = pare-choc arrière, sol) ----------
const shadow = (c, w) => { c.fillStyle = 'rgba(20,10,20,.3)'; c.beginPath(); c.ellipse(w / 2, 2, w * .54, 20, 0, 0, 7); c.fill(); };
export function taxi(c, o) {
  c.save(); c.translate(o.x, o.y); c.scale(o.s, o.s); shadow(c, 760); c.translate(0, o.b || 0);
  ink(c, 'M 190 -166 C 220 -244 260 -262 330 -264 L 440 -262 C 490 -256 520 -214 556 -166 Z', '#cfeaf2', { lw: 6 });
  c.save(); c.clip(P('M 190 -166 C 220 -244 260 -262 330 -264 L 440 -262 C 490 -256 520 -214 556 -166 Z', .3)); c.fillStyle = '#6d5a6b'; c.fillRect(150, -280, 450, 130); face(c, 300, -196, 32, { cap: '#2a9d8f', shirt: '#2a9d8f', skin: '#5d3420', e: o.e2 }); c.restore();
  face(c, 440, -196, 36, { skin: '#6d4029', hair: '#1d1613', shirt: '#fff', e: o.e, flip: 1 });
  const by = 'M 14 -70 C 6 -120 20 -158 60 -164 L 200 -172 C 226 -250 260 -272 330 -274 L 440 -272 C 500 -268 530 -218 562 -172 L 690 -150 C 742 -140 756 -110 752 -56 L 740 -44 L 24 -44 Z M 212 -170 L 368 -170 L 368 -254 L 330 -254 C 270 -254 240 -236 212 -170 Z M 392 -170 L 540 -170 C 514 -216 490 -250 440 -254 L 392 -254 Z';
  const p = P(by); c.fillStyle = '#ffc91f'; c.fill(p, 'evenodd'); c.save(); c.clip(p, 'evenodd'); c.fillStyle = DK; c.fillRect(0, -86, 780, 60); c.fillStyle = LT; c.fillRect(0, -164, 780, 8);
  for (let i = 0; i < 40; i++) for (let j = 0; j < 2; j++) { c.fillStyle = (i + j) % 2 ? INK : '#fff'; c.fillRect(i * 20, -126 + j * 14, 20, 14); } c.restore(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(p);
  ink(c, 'M 380 -262 L 380 -50 M 214 -168 L 222 -52 M 560 -166 L 552 -52', null, { lw: 4 }); for (const x of [336, 510]) ink(c, `M ${x - 24} -146 L ${x} -146`, null, { lw: 8 });
  ink(c, 'M 700 -126 L 746 -120 L 750 -92 L 706 -96 Z', '#fff6c4', { lw: 4.5 }); ink(c, 'M 14 -130 L 38 -134 L 38 -98 L 12 -98 Z', '#ff4d4d', { lw: 4.5 }); ink(c, 'M 640 -66 L 766 -68 L 760 -34 L 650 -34 Z', '#d8d5cf'); ink(c, 'M -4 -70 L 90 -68 L 84 -34 L 4 -34 Z', '#d8d5cf');
  ink(c, 'M 318 -276 L 322 -318 L 446 -318 L 450 -276 Z', '#fff', { lw: 5 }); txt(c, 'TAXI', 384, -298, 38, { ow: 0, fill: INK });
  // bras + téléphone qui filme
  limb(c, [[446, -168], [484, -206], [516, -240 + Math.sin(G.t * 8) * 4]], 17, '#6d4029'); c.save(); c.translate(520, -262 + Math.sin(G.t * 8) * 4); c.rotate(-.12); ink(c, 'M -17 -32 L 17 -32 L 17 32 L -17 32 Z', '#15151c', { lw: 5 }); circ(c, -6, -20, 5, '#8fd3ff', 2.5); if (G.t * 2 % 1 < .5) circ(c, 6, 20, 5, '#f33', 0); c.restore();
  wheel(c, 150, -52, 54, o.rot, { car: 1, rim: '#e8e4dc', n: 6 }); wheel(c, 612, -52, 54, o.rot + .6, { car: 1, rim: '#e8e4dc', n: 6 }); c.restore();
}
export function minibus(c, o) {
  c.save(); c.translate(o.x, o.y); c.scale(o.s, o.s); shadow(c, 860); c.translate(0, o.b || 0);
  // chargement du toit
  c.save(); c.translate(0, o.lb || 0);
  ink(c, 'M 70 -400 C 66 -470 180 -476 196 -404 Z', '#c98a4b'); ink(c, 'M 120 -456 L 130 -476 L 146 -458 Z', '#c98a4b', { lw: 4 });
  ink(c, 'M 190 -402 L 196 -496 L 330 -496 L 332 -402 Z', '#3a86ff', { sh: [['M 190 -440 L 340 -440 L 340 -400 L 190 -400 Z', DK]] }); ink(c, 'M 240 -494 L 246 -404 M 288 -494 L 286 -404', null, { lw: 9, stroke: '#e63946' });
  ink(c, 'M 330 -402 C 330 -452 440 -452 440 -402 Z', '#2a9d8f'); ink(c, 'M 640 -400 L 650 -470 L 742 -470 L 742 -400 Z', '#e9c46a'); circ(c, 696, -436, 22, '#e76f51', 4);
  limb(c, [[78, -476], [660, -508]], 24, '#f4a3b5', 5); circ(c, 80, -476, 17, '#fff', 4.5); circ(c, 660, -508, 15, '#e06b86', 4.5);
  c.restore();
  if (o.goat) goat(c, 540, -400 - (o.gh || 0), 1.15, o.goat);
  ink(c, 'M 60 -394 L 770 -394 M 60 -374 L 770 -374', null, { lw: 7 }); for (let i = 0; i < 8; i++) ink(c, `M ${70 + i * 99} -396 L ${70 + i * 99} -352`, null, { lw: 6 });
  const bd = 'M 20 -60 L 18 -330 C 20 -350 40 -356 60 -356 L 700 -356 C 740 -356 760 -336 780 -296 L 812 -206 C 850 -196 862 -170 860 -120 L 858 -52 L 20 -50 Z';
  ink(c, bd, '#f7f3ea', { lw: 6, sh: [['M 0 -150 L 880 -150 L 880 -100 L 0 -100 Z', '#1fa3dc'], ['M 0 -100 L 880 -100 L 880 -86 L 0 -86 Z', '#ffc91f'], ['M 0 -84 L 880 -84 L 880 -30 L 0 -30 Z', DK]] });
  const Ppl = [{ skin: '#5d3420', scarf: '#ff8a1f', shirt: '#7b2cbf' }, { skin: '#7a4a2e', hair: '#1d1613', shirt: '#2bd158' }, { skin: '#6d4029', cap: '#e63946', shirt: '#ffc91f' }, { skin: '#8a5636', hair: '#1d1613', shirt: '#fff' }];
  for (let i = 0; i < 4; i++) {
    const x = 50 + i * 146, w = `M ${x} -324 L ${x + 126} -324 L ${x + 126} -196 L ${x} -196 Z`; ink(c, w, '#54445a', { lw: 5 });
    c.save(); c.clip(P(w, .3)); face(c, x + 62, -248 + Math.sin(G.t * 10 + i * 2) * 5 - (o.jump || 0) * 20, 38, { ...Ppl[i], e: o.e }); c.restore(); ink(c, w, null, { lw: 5 });
    if (i % 2 === 0) { const q = Math.sin(G.t * 12 + i) * 14; limb(c, [[x + 100, -200], [x + 118, -250], [x + 108 + q, -300]], 15, Ppl[i].skin); circ(c, x + 108 + q, -304, 12, Ppl[i].skin, 4.5); }
  }
  const dw = 'M 642 -324 L 712 -324 C 734 -300 752 -250 766 -206 L 642 -196 Z'; ink(c, dw, '#54445a'); c.save(); c.clip(P(dw, .3)); face(c, 690, -244, 38, { skin: '#5d3420', cap: '#fff', shirt: '#e76f51', e: o.e }); c.restore(); ink(c, dw, null);
  txt(c, 'ON EST ENSEMBLE', 330, -126, 40, { ow: 0, fill: '#fff' }); ink(c, 'M 630 -340 L 630 -60 M 200 -150 L 200 -60', null, { lw: 4 });
  ink(c, 'M 812 -168 L 856 -160 L 858 -118 L 814 -122 Z', '#fff6c4'); ink(c, 'M 10 -180 L 30 -180 L 30 -124 L 10 -124 Z', '#ff4d4d', { lw: 4.5 }); ink(c, 'M -6 -66 L 876 -66 L 872 -36 L -4 -36 Z', '#4a4854');
  wheel(c, 170, -54, 58, o.rot, { car: 1, rim: '#e8e4dc', n: 6 }); wheel(c, 690, -54, 58, o.rot + .6, { car: 1, rim: '#e8e4dc', n: 6 }); c.restore();
}
export function truck(c, o) {
  c.save(); c.translate(o.x, o.y); c.scale(o.s, o.s); shadow(c, 1180); c.translate(0, o.b || 0);
  ink(c, 'M 0 -96 L 1160 -96 L 1160 -60 L 0 -60 Z', '#3a3842');
  ink(c, 'M 6 -480 L 800 -480 L 800 -104 L 6 -104 Z', '#1b9e5a', { lw: 7, sh: [['M 0 -170 L 810 -170 L 810 -90 L 0 -90 Z', DK]] });
  ink(c, 'M 30 -452 L 776 -452 L 776 -190 L 30 -190 Z', '#ffc91f', { lw: 5 }); ink(c, 'M 48 -434 L 758 -434 L 758 -208 L 48 -208 Z', '#e63946', { lw: 5 });
  txt(c, 'QUI VA DOUCEMENT', 403, -362, 70, { ow: 14 }); txt(c, 'VA SÛREMENT', 403, -278, 74, { fill: '#ffe14a', ow: 14 });
  for (let i = 0; i < 10; i++) { c.save(); c.translate(56 + i * 77, -148); c.rotate(.785); ink(c, 'M -17 -17 L 17 -17 L 17 17 L -17 17 Z', ['#ffc91f', '#e63946', '#3a86ff'][i % 3], { lw: 4 }); c.restore(); }
  ink(c, 'M 820 -110 L 820 -430 C 822 -450 840 -460 860 -460 L 1050 -460 C 1080 -456 1096 -430 1108 -380 L 1130 -270 C 1160 -262 1172 -240 1172 -200 L 1170 -84 L 820 -84 Z', '#2f6fed', { lw: 7, sh: [['M 800 -180 L 1190 -180 L 1190 -70 L 800 -70 Z', DK], ['M 830 -444 L 1080 -444 L 1080 -432 L 830 -432 Z', LT]] });
  const w = 'M 880 -420 L 1040 -420 C 1060 -400 1078 -330 1086 -284 L 880 -272 Z'; ink(c, w, '#54445a'); c.save(); c.clip(P(w, .3)); face(c, 985, -330, 48, { skin: '#6d4029', hair: '#8d8996', shirt: '#ffc91f', e: o.e, flip: 1 }); c.restore(); ink(c, w, null);
  ink(c, 'M 868 -250 L 868 -100 M 1096 -260 L 1090 -100 M 890 -230 L 924 -230', null, { lw: 5 }); ink(c, 'M 1120 -230 L 1168 -222 L 1170 -176 L 1122 -180 Z', '#fff6c4'); ink(c, 'M 1050 -110 L 1190 -112 L 1186 -56 L 1056 -56 Z', '#d8d5cf');
  ink(c, 'M 850 -462 L 850 -500 L 1010 -500 L 1010 -462 Z', '#ffc91f'); txt(c, 'KLAXON', 930, -481, 32, { ow: 0, fill: INK });
  c.save(); c.translate(1040, -478); const hk = o.horn ? 1 + Math.sin(G.t * 70) * .08 : 1; c.scale(hk, hk); ink(c, 'M -20 -10 L 30 -12 L 60 -30 L 60 18 L 30 4 L -20 4 Z', '#e8b923'); c.restore();
  if (o.horn) for (let i = 0; i < 3; i++) { c.strokeStyle = '#fff'; c.lineWidth = 9; c.beginPath(); c.arc(1080, -482, 60 + i * 34 + (G.t * 160 % 34), -.7, .7); c.stroke(); }
  for (const x of [130, 270, 950]) wheel(c, x, -66, 70, o.rot + x, { car: 1, rim: '#ffc91f', n: 6 }); c.restore();
}
