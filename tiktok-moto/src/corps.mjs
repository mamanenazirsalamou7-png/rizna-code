// Personnages en pied (hors moto). Origine = sol entre les pieds.
import { P, ink, circ, limb, ik, txt, INK, DK, LT, G, rnd } from './core.mjs';
import { STY, helmet, mamieHead, goat } from './actors.mjs';
const sole = (c, x, y, s, col, r = 0) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); ink(c, 'M -26 -34 C -8 -40 8 -40 14 -32 C 26 -24 56 -24 60 -6 L 60 2 L -28 2 C -32 -10 -32 -24 -26 -34 Z', col, { lw: 5, sh: [['M -40 -10 L 70 -10 L 70 -6 L -40 -6 Z', 'rgba(255,255,255,.5)']] }); ink(c, 'M -30 -6 L 62 -6 L 60 6 L -28 6 Z', '#fff', { lw: 5 }); ink(c, 'M 8 -32 L 18 -22 M 18 -30 L 26 -20', null, { lw: 4, stroke: '#fff' }); c.restore(); };
export function hand(c, x, y, type, col, rot = 0, s = 1) {
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); const f = (a, l, w = 11) => limb(c, [[Math.cos(a) * 8, Math.sin(a) * 8], [Math.cos(a) * l, Math.sin(a) * l]], w, col, 4);
  if (type === 'open') { for (const a of [-2.2, -1.75, -1.35, -.95]) f(a, 36); f(-.15, 30, 12); }
  if (type === 'peace') { f(-1.85, 44); f(-1.2, 44); }
  if (type === 'thumb') f(-1.57, 36, 14);
  circ(c, 0, 0, 20, col, 4.5); if (type !== 'open') ink(c, 'M -4 -8 C 6 -10 14 -8 16 -4 M -6 2 C 6 0 14 2 17 4 M -4 11 C 6 9 12 10 15 12', null, { lw: 3.2 }); c.restore();
}
const shade = (c, w) => { c.fillStyle = 'rgba(20,10,20,.28)'; c.beginPath(); c.ellipse(4, 4, w, 18, 0, 0, 7); c.fill(); };
const head = (c, S, x, y, s, e, r = 0) => { c.save(); c.translate(x, y); c.rotate(r); c.scale(s, s); helmet(c, S, e); c.restore(); };
export function tonton(c, e = 'cool') {
  const S = STY.red, b = Math.sin(G.t * 3) * 3; shade(c, 150);
  limb(c, [[-88, -262], [-142, -200], [-92, -150]], 40, '#c41822', 5); // bras arrière, poing sur la hanche
  for (const [x, k] of [[-46, 1], [44, 0]]) { ink(c, `M ${x - 36} -126 L ${x + 40} -126 L ${x + 32} -24 L ${x - 30} -24 Z`, '#2b2d3a', { sh: [[`M ${x - 50} -130 L ${x - 14} -130 L ${x - 14} -20 L ${x - 50} -20 Z`, DK]] }); sole(c, x - 6, -4, 1.1, '#e4202c'); }
  ink(c, `M -96 -270 C -50 -306 56 -306 88 -268 C 122 -230 ${138 + b} -176 ${120 + b} -128 C 90 -92 -70 -92 -108 -124 C -126 -170 -122 -236 -96 -270 Z`, '#fff', { lw: 6 });
  ink(c, `M -40 -128 C 10 -116 70 -118 ${116 + b} -134 C 104 -94 -14 -86 -60 -106 Z`, S.skin, { lw: 5, j: .8 }); circ(c, 62, -112, 5, '#5a3018', 0); // ventre qui dépasse
  ink(c, `M -8 -292 C -60 -296 -88 -284 -100 -266 C -128 -226 -130 -160 -112 -116 C -84 -96 -46 -98 -22 -104 C -14 -170 -16 -240 -8 -292 Z`, S.jacket, { lw: 6, sh: [['M -140 -300 L -84 -300 L -84 -90 L -140 -90 Z', DK]] });
  ink(c, `M 46 -296 C 76 -290 90 -268 98 -252 C 128 -214 ${140 + b} -170 ${126 + b} -128 L 96 -120 C 98 -180 70 -250 46 -296 Z`, S.jacket, { lw: 6 }); ink(c, 'M -72 -250 L -44 -180', null, { lw: 12, stroke: '#fff' }); circ(c, -58, -148, 17, '#ffce2e', 4); txt(c, '1', -58, -148, 24, { ow: 0, fill: INK });
  ink(c, 'M 0 -290 C 14 -262 32 -262 44 -290', null, { lw: 8, stroke: '#ffce2e' }); circ(c, 22, -262, 12, '#ffce2e', 4); // chaîne en or
  head(c, S, 14, -352, 1.75, e); limb(c, [[96, -256], [158, -214], [176, -282]], 40, S.jacket, 5); hand(c, 178, -306, 'thumb', S.skin, 0, 1.35);
}
export function dents(c, e = 'happy') {
  const S = STY.green, w = Math.sin(G.t * 4) * 5; shade(c, 110);
  limb(c, [[-34, -396], [-96, -330], [-70, -236]], 24, '#15171d', 5); hand(c, -68, -226, 'open', S.skin, 3.1, 1);
  for (const [a, k] of [[-20, -44], [20, 34]]) { limb(c, [[a, -214], [a + k * .5 - 4, -116], [k, -34]], 34, S.pants, 5); ink(c, `M ${a + k * .5 - 16} -130 L ${a + k * .5 + 8} -122 M ${a + k * .5 - 14} -114 L ${a + k * .5 + 6} -108`, null, { lw: 4, stroke: '#dfe6ff' }); limb(c, [[k - 2, -46], [k, -34]], 24, '#ffd83a', 4); sole(c, k, -4, 1, S.body); }
  ink(c, 'M -46 -410 C -20 -424 26 -424 48 -406 L 46 -300 L 38 -206 C 10 -196 -16 -196 -40 -208 L -44 -300 Z', S.jacket, { lw: 6, sh: [['M -60 -430 L -20 -430 L -24 -190 L -60 -190 Z', DK]] });
  ink(c, 'M -6 -418 L 30 -418 L 22 -204 L -2 -204 Z', '#fff', { lw: 4.5 }); txt(c, '2', 11, -300, 36, { ow: 0, fill: '#1fae4a' }); ink(c, 'M -42 -340 L -8 -330 M 26 -330 L 47 -336', null, { lw: 11, stroke: S.body }); ink(c, 'M -40 -214 C -10 -204 14 -204 40 -214', null, { lw: 12, stroke: '#8a5a2b' }); circ(c, 10, -206, 8, '#ffce2e', 3.5);
  head(c, S, 6, -496, 1.7, e, w * .008); limb(c, [[42, -394], [122, -400], [138 + w, -490]], 24, S.jacket, 5); hand(c, 140 + w, -508, 'peace', S.skin, .1, 1.15);
}
export function fou(c, e = 'cool') {
  const S = STY.orange, w = Math.sin(G.t * 9) * 8; shade(c, 120);
  limb(c, [[-40, -300], [-116, -330], [-140, -420 - w]], 30, '#174cab', 5); hand(c, -142, -438 - w, 'open', S.skin, -.3, 1.15);
  limb(c, [[30, -166], [104, -176], [112, -92]], 40, S.pants, 5); sole(c, 112, -66, 1.05, '#1f5fd8', -.25); ink(c, 'M 80 -196 C 104 -208 128 -196 128 -172 L 112 -154 L 82 -162 Z', '#fff', { lw: 4.5 });
  limb(c, [[-20, -160], [-40, -96], [-22, -36]], 40, '#e0640a', 5); sole(c, -24, -4, 1.1, '#1f5fd8'); ink(c, 'M -62 -122 C -40 -134 -20 -124 -18 -102 L -26 -78 L -56 -84 Z', '#fff', { lw: 4.5 });
  ink(c, 'M -58 -310 C -24 -330 30 -328 58 -306 C 62 -250 58 -200 48 -152 C 18 -138 -22 -138 -50 -154 C -62 -206 -64 -258 -58 -310 Z', S.jacket, { lw: 6, sh: [['M -80 -330 L -30 -330 L -30 -130 L -80 -130 Z', DK]] });
  ink(c, 'M -60 -256 L 8 -220 L 60 -262 L 60 -232 L 8 -188 L -58 -224 Z', '#ffd83a', { lw: 4.5 }); txt(c, '3', 8, -286, 54, { ow: 10 }); ink(c, 'M -52 -160 C -20 -146 20 -146 50 -160', null, { lw: 12, stroke: '#fff' });
  head(c, S, 8, -388, 1.75, e, -.08); limb(c, [[54, -296], [128, -272], [166, -350 + w]], 30, S.jacket, 5); hand(c, 170, -368 + w, 'open', S.skin, .35, 1.15);
}
export function mamie2(c, e, shades = false) {
  const w = Math.sin(G.t * 3) * 4, wax = '#7b2cbf', skin = '#6d4029'; shade(c, 140);
  for (const x of [-36, 42]) { limb(c, [[x, -60], [x, -20]], 24, skin, 4.5); ink(c, `M ${x - 22} -22 C ${x} -34 ${x + 40} -26 ${x + 46} -4 L ${x - 24} -2 Z`, '#ff4f8b', { lw: 5 }); circ(c, x + 24, -22, 9, '#fff', 3); }
  ink(c, 'M -64 -250 C -110 -220 -126 -170 -106 -132 L -70 -128 C -70 -170 -60 -200 -40 -220 Z', '#5f1f99', { lw: 6 }); // manche arrière
  c.save(); c.translate(-92, -110); ink(c, 'M -22 -34 C -18 -66 26 -66 28 -34', null, { lw: 7 }); ink(c, 'M -40 -36 L 44 -36 L 50 26 C 20 36 -24 36 -46 26 Z', '#e63946', { lw: 5, sh: [['M -60 0 L 60 0 L 60 50 L -60 50 Z', DK]] }); circ(c, 2, -22, 8, '#ffce2e', 3.5); c.restore(); circ(c, -90, -146, 15, skin, 4.5);
  const d = `M -56 -272 C -20 -292 34 -292 62 -268 C 96 -200 ${118 + w} -110 ${126 + w} -44 C 60 -28 -62 -28 ${-118 + w} -44 C -106 -120 -92 -200 -56 -272 Z`; ink(c, d, wax, { lw: 6, j: 1 });
  c.save(); c.clip(P(d, .2)); for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) { const x = -120 + i * 50 + (j % 2) * 25, y = -250 + j * 50; circ(c, x, y, 15, '#ffb703', 0); circ(c, x, y, 9, '#e63946', 0); circ(c, x, y, 4, '#fff', 0); } c.fillStyle = DK; c.fill(P('M -140 -290 L -50 -290 L -70 -20 L -140 -20 Z', .5)); c.fillStyle = '#ffb703'; c.fillRect(-140, -66, 290, 12); c.restore(); ink(c, d, null, { lw: 6, j: 1 });
  ink(c, 'M -34 -280 C -10 -254 24 -254 44 -280', null, { lw: 5 }); for (let i = 0; i < 6; i++) circ(c, -30 + i * 14.5, -272 + Math.sin(i / 5 * 3.14) * 19, 8, i % 2 ? '#fff' : '#18b8b0', 3);
  c.save(); c.translate(4, -338); c.scale(1.8, 1.8); mamieHead(c, shades, e); c.restore();
  limb(c, [[58, -250], [128, -226], [150, -306 + w]], 24, skin, 5); ink(c, `M 36 -276 C 74 -276 120 -250 136 -214 L 104 -186 C 80 -200 60 -210 44 -214 Z`, wax, { lw: 6, j: 1 }); // manche avant
  c.save(); c.translate(152, -322 + w); c.rotate(.35 + w * .03); ink(c, 'M -16 20 C -26 -20 -24 -74 0 -84 C 26 -76 26 -20 16 20 C 8 32 -8 32 -16 20 Z', '#18b8b0', { lw: 5 }); ink(c, 'M -20 -36 C -4 -58 8 -58 21 -36 L 18 -22 C 6 -40 -6 -40 -18 -22 Z', '#ffb703', { lw: 4.5 }); c.restore(); hand(c, 152, -318 + w, 'fist', skin, 0, 1.05); // la sandale !
}
export function chevre(c, bleat) { shade(c, 110); goat(c, 0, 0, 2, { head: Math.sin(G.t * 3) * .05, bleat }); ink(c, 'M 70 -176 C 84 -160 104 -158 124 -164', null, { lw: 12, stroke: '#ffce2e' }); circ(c, 98, -150, 13, '#ffce2e', 4); }
