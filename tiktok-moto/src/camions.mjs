// Vieux camions. Repère : essieu avant x=0, sol y=0, avant vers la droite. o: {x,y,s,t,rot}
import { P, rnd, G } from './core.mjs'; import { tete, TEINTES } from './pilote.mjs';
const K = '#15130f', LW = 3.6, sn = Math.sin;
const f = (c, d, fill, lw = LW, rule) => { const p = typeof d === 'string' ? P(d, .7) : d; if (fill) { c.fillStyle = fill; rule ? c.fill(p, rule) : c.fill(p); } if (lw) { c.strokeStyle = K; c.lineWidth = lw; c.lineJoin = c.lineCap = 'round'; c.stroke(p); } return p; };
const l = (c, d, lw = 2.6, col = K) => { c.strokeStyle = col; c.lineWidth = lw; c.lineJoin = c.lineCap = 'round'; c.stroke(P(d, .6)); };
const R = (x, y, w, h) => `M ${x} ${y} L ${x + w} ${y} L ${x + w} ${y + h} L ${x} ${y + h} Z`;
const dans = (c, p, fn, rule) => { c.save(); rule ? c.clip(p, rule) : c.clip(p); fn(); c.restore(); };
// --- usure
function rouille(c, x, y, r, k, coul = 1) {
  for (const [q, col] of [[1, '#c0743a'], [.74, '#94491f'], [.4, '#5f2c14']]) { c.fillStyle = col; c.beginPath(); for (let i = 0; i <= 11; i++) { const a = i % 11 * .5712, z = r * q * (.62 + rnd(k * 9 + i % 11) * .7); c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * z * 1.25, y + Math.sin(a) * z * .85); } c.fill(); }
  if (coul) for (let i = 0; i < 3; i++) { c.strokeStyle = 'rgba(133,66,28,.75)'; c.lineWidth = 2 + rnd(k + i) * 3; c.lineCap = 'round'; const u = x + (rnd(k * 3 + i) - .5) * r * 1.7; c.beginPath(); c.moveTo(u, y + r * .3); c.lineTo(u + 1, y + r * (1 + rnd(k * 5 + i) * 1.3)); c.stroke(); }
  for (let i = 0; i < 5; i++) { c.fillStyle = '#94491f'; c.beginPath(); c.arc(x + (rnd(k * 7 + i) - .5) * r * 3.6, y + (rnd(k * 11 + i) - .5) * r * 2.8, 1.5 + rnd(k + i * 3) * 3, 0, 7); c.fill(); }
}
function plaque(c, x, y, w, h, col, a = 0) { c.save(); c.translate(x, y); c.rotate(a); f(c, R(-w / 2, -h / 2, w, h), col, 2.6); c.fillStyle = K; for (const i of [-1, 1]) for (const j of [-1, 1]) { c.beginPath(); c.arc(i * (w / 2 - 6), j * (h / 2 - 6), 2, 0, 7); c.fill(); } c.restore(); }
const bosse = (c, x, y, s = 1) => l(c, `M ${x} ${y} l ${14 * s} ${-16 * s} l ${-2 * s} ${15 * s} l ${15 * s} ${-13 * s} l ${-3 * s} ${16 * s} l ${17 * s} ${-9 * s} M ${x + 6 * s} ${y + 10 * s} l ${34 * s} ${9 * s}`, 2.4);
const fele = (c, x, y, s = 1) => { for (const a of [-2.7, -1.9, -1, -.2, .7, 1.8, 2.6]) { const r = (12 + rnd(a * 9) * 20) * s; l(c, `M ${x} ${y} L ${x + Math.cos(a) * r * .55 + 3} ${y + sn(a) * r * .55} L ${x + Math.cos(a) * r} ${y + sn(a) * r}`, 1.7, '#3b4648'); } l(c, `M ${x - 7 * s} ${y - 3 * s} L ${x} ${y - 8 * s} L ${x + 8 * s} ${y - 1 * s} L ${x + 1} ${y + 8 * s} Z`, 1.5, '#3b4648'); };
function roue(c, x, r, rot, k, jante = '#8a5a3a') { const vo = sn(rot + k) * .02; c.save(); c.translate(x, -r + Math.abs(sn(rot * .5 + k)) * -1.5); c.rotate(vo); const cer = (q, col, lw = LW) => { c.beginPath(); c.arc(0, 0, q, 0, 7); if (col) { c.fillStyle = col; c.fill(); } if (lw) { c.strokeStyle = K; c.lineWidth = lw; c.stroke(); } };
  cer(r, '#2a2826'); c.rotate(rot); c.strokeStyle = '#4a4540'; c.lineWidth = 3; for (let i = 0; i < 18; i++) { c.rotate(Math.PI / 9); if (rnd(i + k) > .25) { c.beginPath(); c.moveTo(r - 9, 0); c.lineTo(r - 2, 3); c.stroke(); } } cer(r * .62, '#4c4844', 2.4); cer(r * .54, jante, 3);
  c.save(); c.beginPath(); c.arc(0, 0, r * .53, 0, 7); c.clip(); rouille(c, r * .2, r * .25, r * .24, k, 0); rouille(c, -r * .32, -r * .15, r * .16, k + 4, 0); c.restore(); c.fillStyle = K; for (let i = 0; i < 8; i++) { c.rotate(Math.PI / 4); c.beginPath(); c.ellipse(r * .38, 0, r * .055, r * .085, 0, 0, 7); c.fill(); } cer(r * .2, '#3a3633', 2.6); if (k % 3 !== 1) for (let i = 0; i < 5; i++) { c.rotate(1.2566); c.fillStyle = '#b9aea0'; c.beginPath(); c.arc(r * .12, 0, 2.3, 0, 7); c.fill(); } c.restore(); }
export function fumee(c, x, y, t, k = 1, col = '#4b4849') { for (let i = 11; i >= 0; i--) { const v = t * 13, g = (i + (v % 1)) / 12, q = Math.floor(v) - i, r = (11 + g * 62 * k) * Math.min(1, (1 - g) * 2.6), X = x - g * 330 * (.8 + rnd(q) * .4), Y = y - g * 78 - sn(g * 5 + q) * 16; c.beginPath(); for (let j = 0; j < 6; j++) { const a = j * 1.047 + q; c.moveTo(X + Math.cos(a) * r * .6 + r * .55, Y + sn(a) * r * .5); c.arc(X + Math.cos(a) * r * .6, Y + sn(a) * r * .5, r * .55, 0, 7); } c.strokeStyle = K; c.lineWidth = 3.4; c.stroke(); c.fillStyle = col; c.fill(); if (r > 20) l(c, `M ${X - r * .4} ${Y} q ${r * .3} ${-r * .4} ${r * .6} ${-r * .1}`, 2, '#2c2a2b'); } }
const chauffeur = (c, x, y, o) => { const T = TEINTES.noir; c.save(); c.translate(x, y + sn(o.t * 19) * 2); c.fillStyle = T.f; c.strokeStyle = T.l; c.lineWidth = 3; c.beginPath(); c.ellipse(-4, 48, 25, 22, 0, 0, 7); c.fill(); c.stroke(); if (o.regarde) c.scale(-1, 1); tete(c, 0, 0, 24, T, sn(o.t * 7) * .08); c.restore(); };
const poing = (c, x, y, o) => { if (o.drapeau) { const b = sn(o.t * 14) * 12; c.save(); c.translate(x + 62, y - 20); c.rotate(.25 + sn(o.t * 9) * .22); l(c, 'M 0 30 L 0 -128', 10); l(c, 'M 0 30 L 0 -128', 5, '#a57a4a'); f(c, `M 0 -126 Q -44 ${-140 + b} -92 ${-122 - b} L -90 ${-52 - b} Q -44 ${-70 + b} 0 -56 Z`, '#fff'); c.restore(); } if (!o.poing && !o.drapeau) return; const T = TEINTES.noir, a = sn(o.t * 30) * 20; for (const [w, k] of [[21, T.l], [14, T.f]]) { c.strokeStyle = k; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y + 42); c.quadraticCurveTo(x + 52, y + 44, x + 58 + a * .5, y - 22 + a * .4); c.stroke(); } c.fillStyle = T.f; c.strokeStyle = T.l; c.lineWidth = 3.4; c.beginPath(); c.arc(x + 58 + a * .5, y - 30 + a * .4, 15, 0, 7); c.fill(); c.stroke(); };
function reservoir(c, x, w, k) { const p = f(c, R(x, -130, w, 76), '#a9a49a'); dans(c, p, () => { rouille(c, x + w * .7, -72, 20, k); rouille(c, x + 14, -118, 10, k + 2); }); for (const q of [.16, .8]) f(c, R(x + w * q, -132, 9, 80), '#6a5a4a', 2.4); bosse(c, x + w * .34, -88, .8); f(c, `M ${x + w * .44} -134 l 18 0 l 0 -8 l -18 0 Z`, '#26241f', 2); }
const corde = (c, x, y, x2, y2, m) => { l(c, `M ${x} ${y} Q ${(x + x2) / 2} ${Math.max(y, y2) + m} ${x2} ${y2}`, 6.5); l(c, `M ${x} ${y} Q ${(x + x2) / 2} ${Math.max(y, y2) + m} ${x2} ${y2}`, 3.4, '#d9b56a'); };
const debut = (c, o) => { c.save(); c.translate(o.x, o.y); c.scale(o.s || 1, o.s || 1); if (o.pique) c.rotate(.011 * o.pique); G.t = o.t; c.fillStyle = 'rgba(0,0,0,.17)'; };
const hop = (o, k) => sn(o.t * 21 + k) * 2.4 + sn(o.t * 34 + k * 2) * 1.3;

// 1. Le vieux bleu : capot, bâche rapiécée, arrière relevé
export function camionBleu(c, o) {
  const b = '#3f6fb0', b2 = '#6d97c4', h = hop(o, 0), h2 = hop(o, 2), rot = o.rot || 0; debut(c, o); c.beginPath(); c.ellipse(-430, 2 + (o.lift || 0), 600, 11, 0, 0, 7); c.fill();
  fumee(c, -1010, -96, o.t, .8);
  f(c, 'M -980 -118 L -100 -104 L -100 -84 L -980 -96 Z', '#57504a'); l(c, 'M -620 -92 L -330 -70 M -640 -108 L -330 -92', 7); l(c, 'M -620 -92 L -330 -70', 3.5, '#7a5b45');
  for (const x of [-930, -760]) { l(c, `M ${x} -65 Q ${x + 40} -150 ${x + 80} -150 Q ${x + 120} -150 ${x + 150} -66`, 15); l(c, `M ${x} -65 Q ${x + 40} -150 ${x + 80} -150 Q ${x + 120} -150 ${x + 150} -66`, 9, '#8d6a50'); }
  roue(c, -900, 65, rot, 2); roue(c, -735, 65, rot + 1, 4, '#5d6d78'); reservoir(c, -330, 132, 5);
  c.save(); c.translate(-172, -122 + h2); c.rotate(.142);
  // chargement qui dépasse, bâche
  f(c, 'M -850 -210 l -70 -34 l -8 20 l 74 40 Z', '#8a5f38'); f(c, 'M -846 -150 l -62 -8 l 0 22 l 64 6 Z', '#a57a4a'); c.fillStyle = '#e0bd84'; c.strokeStyle = K; c.lineWidth = 3; c.beginPath(); c.ellipse(-924, -234, 7, 12, .5, 0, 7); c.fill(); c.stroke();
  const ba = f(c, `M -4 -66 Q -8 -150 -34 -172 Q -90 -196 -210 -190 Q -290 -212 -350 -246 Q -410 -300 -500 -292 Q -610 -330 -700 -322 Q -800 -344 -852 -318 Q -872 -200 -860 -66 Z`, '#a7a294');
  dans(c, ba, () => { c.fillStyle = 'rgba(90,78,58,.28)'; for (let i = 0; i < 9; i++) { c.beginPath(); c.ellipse(-60 - i * 96, -90 - rnd(i) * 130, 52, 22 + rnd(i * 3) * 20, .2, 0, 7); c.fill(); } l(c, 'M -852 -90 Q -500 -120 -8 -82 M -350 -240 Q -330 -160 -352 -70 M -620 -318 Q -600 -190 -628 -70', 2.4, '#6f6a5c'); });
  plaque(c, -240, -128, 74, 56, '#c98a4b', -.08); plaque(c, -520, -214, 92, 64, '#7f97a8', .1); plaque(c, -740, -140, 66, 70, '#b9645a', -.12); for (const [x, y] of [[-240, -128], [-520, -214], [-740, -140]]) l(c, `M ${x - 30} ${y} l 8 -6 m 8 6 l 8 -6 m 8 6 l 8 -6`, 2);
  f(c, `M -430 -280 l 26 30 l -12 8 l 20 26 l -44 -34 l 14 -6 Z`, '#3a3630', 2.6);
  for (const x of [-120, -400, -660]) corde(c, x, -64, x - 40, x > -200 ? -186 : x > -500 ? -296 : -326, -40);
  const r0 = f(c, R(-868, -66, 866, 66), b); dans(c, r0, () => { c.fillStyle = b2; for (let i = 0; i < 9; i++) c.fillRect(-850 + i * 95, -54, 72, 20); for (const [x, y, r, k] of [[-830, -10, 24, 1], [-640, -48, 20, 2], [-470, -6, 30, 3], [-300, -30, 17, 4], [-90, -8, 30, 5], [-20, -56, 15, 6]]) rouille(c, x, y, r, k); });
  for (let i = 0; i < 9; i++) if (i !== 3) l(c, R(-850 + i * 95, -54, 72, 20), 2.4); plaque(c, -530, -44, 84, 26, '#a98b5d', .05); f(c, R(-874, -70, 876, 9), '#4a3d33', 2.6); f(c, R(-872, -5, 872, 15), '#40362e', 2.8); l(c, 'M -868 10 L -880 142', 11); l(c, 'M -868 10 L -880 142', 5.5, b); corde(c, -868, 6, -780, 8, 46 + sn(o.t * 17) * 12); c.restore();
  // cabine
  c.save(); c.translate(0, h); l(c, 'M -168 -96 L -168 -316', 15); l(c, 'M -168 -96 L -168 -316', 8, '#7a4a2c');
  const cab = P('M -147 -84 L -147 -300 Q -146 -330 -112 -331 L 8 -327 L 24 -311 L 4 -311 L 24 -232 Q 92 -222 113 -194 L 121 -120 L 120 -80 L 84 -80 Q 76 -144 0 -146 Q -74 -142 -82 -84 Z M -98 -302 L -98 -242 L 0 -240 L -14 -302 Z', .7);
  chauffeur(c, -52, -272, o); f(c, cab, b, LW, 'evenodd');
  dans(c, cab, () => { c.fillStyle = b2; c.fillRect(-146, -322, 150, 10); for (const [x, y, r, k] of [[-130, -100, 30, 7], [-118, -320, 15, 8], [60, -206, 16, 9], [104, -130, 26, 10], [-28, -158, 24, 11], [18, -262, 12, 12]]) rouille(c, x, y, r, k); }, 'evenodd');
  c.save(); c.translate(-108, -238); c.rotate(sn(o.t * 26) * .012); const po = f(c, 'M 2 2 L 104 2 L 110 74 Q 60 78 34 96 L 2 110 Z', '#5f8f6a', 3); dans(c, po, () => { rouille(c, 24, 92, 20, 13); rouille(c, 92, 60, 14, 14); }); l(c, 'M 10 18 l 26 -2', 6); l(c, 'M 11 18 l 24 -2', 2.6, '#cfc8ba'); c.restore(); fele(c, -22, -290, .8); poing(c, -42, -272, o);
  l(c, 'M 30 -228 L 38 -152 M 24 -214 Q 70 -206 112 -190 M 44 -190 L 96 -182 M 46 -180 L 98 -172', 2.4); bosse(c, 52, -148, .8);
  f(c, 'M 98 -166 L 126 -166 L 126 -112 L 98 -112 Z', '#3a3733', 3); c.fillStyle = '#f2d97a'; c.strokeStyle = K; c.lineWidth = 3; c.beginPath(); c.arc(113, -140, 15, 0, 7); c.fill(); c.stroke(); l(c, 'M 104 -148 L 122 -132 M 105 -131 L 113 -140', 1.8);
  f(c, 'M -96 -62 Q -92 -152 0 -154 Q 90 -152 92 -74 L 78 -74 Q 74 -138 0 -140 Q -78 -138 -80 -62 Z', '#3b342e', 3);
  c.save(); c.translate(86, -88); c.rotate(.12 + sn(o.t * 24) * .05); const pc = f(c, R(0, 0, 64, 24), '#8f8a80'); dans(c, pc, () => rouille(c, 44, 14, 16, 15)); c.restore(); corde(c, 104, -116, 132, -74, 14); l(c, 'M 20 -318 L 46 -296', 5); f(c, R(40, -300, 13, 30), '#55504a', 2.4); c.restore();
  roue(c, 0, 65, rot + 2, 6, '#9a8f7c'); c.restore();
}

// 2 et 3. Gros porteurs à remorque
const STY = { gris: { a: '#83827f', d: '#9d9c97', porte: '#8a5b45', bas: '#403c39', rem: '#4a4643', grain: '#eda13a', bois: 0 }, blanc: { a: '#e6dfcb', d: '#cfc5aa', porte: '#7fa3b0', bas: '#37332f', rem: '#8b6a48', grain: '#eda13a', bois: 1 } };
export function camionRemorque(c, o) {
  const S = STY[o.style || 'gris'], h = hop(o, 1), h2 = hop(o, 3), rot = o.rot || 0, B = S.bois; debut(c, o); c.beginPath(); c.ellipse(-760, 2 + (o.lift || 0), 950, 11, 0, 0, 7); c.fill();
  // remorque
  f(c, R(-1640, -150, 1400, 24), '#57504a'); l(c, 'M -1270 -120 L -1270 -62 L -760 -62 L -760 -120 M -1010 -62 L -1010 -120', 11); l(c, 'M -1270 -120 L -1270 -62 L -760 -62 L -760 -120 M -1010 -62 L -1010 -120', 5, '#7a5b45');
  c.save(); c.translate(0, h2); const g = f(c, 'M -214 -262 Q -330 -282 -420 -312 Q -520 -306 -610 -352 Q -760 -350 -860 -398 Q -1040 -408 -1180 -446 Q -1360 -470 -1500 -428 Q -1640 -380 -1694 -262 Z', S.grain); dans(c, g, () => { for (let i = 0; i < 40; i++) { const x = -250 - rnd(i * 3) * 1400, y = -270 - rnd(i * 7) * 150; l(c, `M ${x} ${y} l ${8 + rnd(i) * 22} ${(rnd(i * 5) - .5) * 14}`, 3, i % 3 ? '#ffc76a' : '#c27a1e'); } });
  for (let i = 0; i < 9; i++) { const v = o.t * 3 + i / 9, u = v % 1, q = Math.floor(v) + i * 7; c.fillStyle = S.grain; c.strokeStyle = K; c.lineWidth = 2; c.beginPath(); c.arc(-1690 - u * 170, -290 + u * u * 270 + rnd(q) * 50, 5, 0, 7); c.fill(); c.stroke(); } // grains qui tombent
  const tub = f(c, 'M -196 -270 L -226 -168 L -1660 -168 Q -1704 -200 -1698 -270 Z', S.rem); dans(c, tub, () => { if (B) { for (let i = 0; i < 4; i++) { c.fillStyle = ['#8b6a48', '#a27d55', '#75563a', '#97744e'][i]; c.fillRect(-1720, -270 + i * 26, 1540, 26); l(c, `M -1720 ${-270 + i * 26} L -190 ${-270 + i * 26}`, 2.6); } } for (let i = 0; i < 9; i++) rouille(c, -300 - i * 160 - rnd(i) * 60, -180 - rnd(i * 5) * 70, (B ? 14 : 22) + rnd(i * 2) * 14, 20 + i); });
  for (let i = 0; i < 10; i++) f(c, R(-330 - i * 142, -274, 15, 110), B ? '#4d443b' : '#5c534c', 2.6); plaque(c, -690, -222, 96, 62, B ? '#6f8fa0' : '#a7643c', .06); plaque(c, -1400, -214, 110, 54, B ? '#b9645a' : '#7c8d78', -.05); f(c, R(-1700, -280, 1508, 11), '#3f3833', 2.6);
  f(c, 'M -1120 -262 l 22 40 l -14 4 l 20 34 l -40 -38 l 14 -6 Z', '#201d1a', 2.4); corde(c, -1480, -272, -1360, -272, 60 + sn(o.t * 15) * 10); c.restore();
  for (const [x, k] of [[-1540, 3], [-1385, 5]]) { f(c, `M ${x - 84} -66 Q ${x - 78} -146 ${x} -148 Q ${x + 78} -146 ${x + 84} -66 L ${x + 70} -66 Q ${x + 64} -134 ${x} -136 Q ${x - 66} -134 ${x - 70} -66 Z`, '#37322e', 3); roue(c, x, 62, rot + k, k, k === 5 ? '#b0a58f' : undefined); }
  f(c, R(-660, -128, 570, 26), '#4b453f'); reservoir(c, -330, 150, 8 + B); c.fillStyle = '#4a4440'; c.strokeStyle = K; c.lineWidth = LW; c.beginPath(); c.arc(-136, -92, 28, 0, 7); c.fill(); c.stroke(); roue(c, -576, 64, rot + 1, 7); roue(c, -420, 64, rot + 2, 8, '#5d6d78'); l(c, 'M -656 -60 Q -660 -140 -576 -142 Q -498 -140 -498 -100 Q -498 -140 -420 -142 Q -340 -140 -338 -70', 8);
  // cabine
  c.save(); c.translate(0, h); if (!B) { fumee(c, -138, -470, o.t, 1.05); l(c, 'M -122 -140 L -122 -440 L -140 -466', 19); l(c, 'M -122 -140 L -122 -440 L -140 -466', 12, '#8f5a38'); for (const y of [-200, -320]) plaque(c, -122, y, 24, 16, '#b9aea0'); } else fumee(c, -150, -64, o.t, .9);
  // galerie : bidon, matelas, pneu, bassine
  f(c, R(-70, -462, 92, 26), B ? '#c65b52' : '#5f8fb5', 3); l(c, `M -48 -462 l 0 26 M -24 -462 l 0 26 M 0 -462 l 0 26`, 2.2); f(c, R(-64, -484, 80, 22), B ? '#e0b04e' : '#c9708a', 3); f(c, R(60, -478, 32, 40), '#d8b32e', 3); l(c, 'M 68 -478 l 0 -9 l 16 0 l 0 9', 4); corde(c, -76, -436, 96, -440, -96);
  const cab = P('M -100 -170 L -100 -385 Q -96 -428 -50 -430 L 92 -428 Q 152 -420 165 -388 L 170 -360 L 175 -170 Z M -56 -372 Q -58 -300 6 -282 L 136 -272 L 130 -372 Z', .7); chauffeur(c, 72, -322, o); c.fillStyle = S.bas; c.fillRect(-56, -372, 50, 92); f(c, cab, S.a, LW, 'evenodd');
  dans(c, cab, () => { c.fillStyle = S.d; c.fillRect(-100, -424, 270, 16); for (const [x, y, r, k] of [[-84, -184, 32, 41], [-76, -400, 18, 42], [150, -190, 30, 43], [120, -412, 16, 44], [-30, -270, 15, 45], [154, -300, 14, 46]]) rouille(c, x, y, r, k + (B ? 9 : 0)); }, 'evenodd');
  l(c, 'M -4 -372 L -4 -284', 6); c.save(); c.translate(6, -276); c.rotate(sn(o.t * 25) * .012); const po = f(c, 'M 0 -2 L 128 7 L 130 102 L 0 102 Z', S.porte, 3); dans(c, po, () => { rouille(c, 20, 90, 24, 47); rouille(c, 112, 40, 15, 48); rouille(c, 70, 98, 16, 49); }); l(c, 'M 14 22 l 28 2', 7); l(c, 'M 15 22 l 26 2', 3, '#d6cfc0'); bosse(c, 62, 62, .9); c.restore();
  poing(c, 82, -322, o); plaque(c, -58, -226, 56, 46, B ? '#b58a52' : '#a98b5d', .1); fele(c, 112, -352, .9); if (B) { c.save(); c.globalAlpha = .9; f(c, 'M -2 -372 L 34 -372 L 30 -318 L -2 -322 Z', '#cfd6cf', 2); c.restore(); l(c, 'M -4 -360 l 36 30 M 30 -368 l -32 34', 4, '#b98d4a'); }
  f(c, 'M 128 -408 L 192 -388 L 186 -374 L 130 -388 Z', '#5a4b3d', 3); l(c, 'M 168 -366 L 198 -352', 5); c.save(); c.translate(198, -352); c.rotate(.15 + sn(o.t * 18) * .12); f(c, R(-7, 0, 15, 44), '#55504a', 2.6); l(c, 'M -5 12 L 6 30', 1.8, '#cfd6d6'); c.restore();
  const bas = f(c, 'M -110 -172 L 177 -172 L 179 -62 L 102 -54 Q 94 -146 0 -148 Q -92 -146 -98 -60 L -112 -60 Z', S.bas); dans(c, bas, () => { rouille(c, 150, -76, 24, 51); rouille(c, -100, -90, 16, 52); });
  c.fillStyle = '#f2d97a'; c.strokeStyle = K; c.lineWidth = 3; c.beginPath(); c.arc(156, -136, 17, 0, 7); c.fill(); c.stroke(); l(c, 'M 147 -146 L 165 -127 M 147 -126 L 156 -136', 1.8); c.save(); c.translate(104, -84); c.rotate(.09 + sn(o.t * 23) * .045); const pc = f(c, R(0, 0, 92, 30), '#99938a'); dans(c, pc, () => { rouille(c, 66, 18, 20, 53); rouille(c, 14, 8, 9, 54); }); c.restore(); corde(c, 128, -112, 184, -74, 18); c.restore();
  roue(c, 0, 65, rot + 3, 9, B ? '#c9bfa8' : '#8a5a3a'); c.restore();
}
// boulon / écrou qui se détache
export const boulon = (c, x, y, a) => { c.save(); c.translate(x, y); c.rotate(a); f(c, 'M -6 -5 L 0 -8 L 6 -5 L 6 4 L 0 8 L -6 4 Z', '#9a8f86', 2); c.restore(); };

export const outils = { f, l, R, dans, rouille, plaque, bosse, fele, roue, chauffeur, poing, corde, hop, debut };
