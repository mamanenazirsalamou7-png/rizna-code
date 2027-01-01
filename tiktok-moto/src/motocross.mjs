// Moto-cross redessinée. Repère local : axe arrière (0,0), axe avant (300,0), y négatif = haut.
import { rnd, G, ik } from './core.mjs'; import { arm, leg, torso, tete, TEINTES } from './pilote.mjs';
let LW = 3.4; export const traitMoto = v => { LW = v; };
const K = '#15130f', j = k => (rnd(k * 7.3 + G.boil * 17) - .5) * 1.5;
export const MOTOS = { blanc: { a: '#ffffff', d: '#b9b8b4', n: '#15130f' }, bleu: { a: '#1f35e6', d: '#1626a8' }, rouge: { a: '#e3202b', d: '#a31019' }, orange: { a: '#ff7a12', d: '#c4540a' }, vert: { a: '#19b24a', d: '#0f7d32' } };
const pth = (c, p, close = true, cur = false) => { c.beginPath(); p.forEach(([x, y, s], i) => { x += j(x + i); y += j(y * 2 + i); i ? (s ? c.quadraticCurveTo(p[i - 1][2] ? x : s[0], p[i - 1][2] ? y : s[1], x, y) : c.lineTo(x, y)) : c.moveTo(x, y); }); close && c.closePath(); };
const poly = (c, p, f, lw = LW) => { pth(c, p); if (f) { c.fillStyle = f; c.fill(); } if (lw) { c.strokeStyle = K; c.lineWidth = lw; c.lineJoin = c.lineCap = 'round'; c.stroke(); } };
const line = (c, p, w = LW, col = K) => { pth(c, p, false); c.strokeStyle = col; c.lineWidth = w; c.lineJoin = c.lineCap = 'round'; c.stroke(); };
const bar = (c, a, b, w, f) => { c.lineCap = 'butt'; const u = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]); c.save(); c.translate(...a); c.rotate(u); c.beginPath(); c.roundRect(-2, -w / 2, L + 4, w, 3.5); c.fillStyle = f; c.fill(); c.strokeStyle = K; c.lineWidth = LW; c.stroke(); c.restore(); };
const ring = (c, r, f, lw, col = K) => { c.beginPath(); c.arc(0, 0, r, 0, 7); if (f) { c.fillStyle = f; c.fill(); } if (lw) { c.strokeStyle = col; c.lineWidth = lw; c.stroke(); } };
function roue(c, x, y, R, rot, rear) {
  c.save(); c.translate(x, y); if (rear) ring(c, R - 12, '#85847f');
  ring(c, R - 8, null, 17, '#17150f'); c.save(); c.rotate(rot); c.strokeStyle = '#17150f'; c.lineWidth = 6; for (let i = 0; i < 22; i++) { c.rotate(Math.PI / 11); c.beginPath(); c.moveTo(R - 2, 0); c.lineTo(R + 2.5, 0); c.stroke(); } c.restore();
  ring(c, R - 18, null, 3.4, '#f2f0ea'); ring(c, R - 21.5, null, 2.2);
  c.save(); c.rotate(rot); c.strokeStyle = rear ? 'rgba(20,18,14,.5)' : 'rgba(20,18,14,.75)'; c.lineWidth = 1.5; for (let i = 0; i < 14; i++) { c.rotate(Math.PI / 7); c.beginPath(); c.moveTo(26, 5); c.lineTo(R - 22, -3); c.stroke(); } ring(c, 28, '#3b3a3a', 2.6); c.fillStyle = '#1e1d1d'; for (let i = 0; i < 8; i++) { c.rotate(Math.PI / 4); c.beginPath(); c.arc(20, 0, 2.6, 0, 7); c.fill(); } c.restore(); c.restore();
}
function roueTournee(c, x, y, rot) { // vue de biais, guidon tourné
  c.save(); c.translate(x, y); c.rotate(1.12); c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, 80, 44, 0, 0, 7); c.ellipse(4, 1, 60, 25, 0, 0, 7, true); c.fillStyle = '#17150f'; c.fill('evenodd');
  for (let i = 0; i < 26; i++) { const a = rot + i * Math.PI / 13; c.beginPath(); c.moveTo(Math.cos(a) * 78, Math.sin(a) * 42); c.lineTo(Math.cos(a) * 83, Math.sin(a) * 47); c.lineWidth = 6; c.strokeStyle = '#17150f'; c.stroke(); }
  c.beginPath(); c.ellipse(4, 1, 57, 22.5, 0, -.5, 2.1); c.lineWidth = 6; c.strokeStyle = '#f2f0ea'; c.stroke(); c.beginPath(); c.ellipse(4, 1, 53, 19, 0, -.5, 2.1); c.lineWidth = 2; c.strokeStyle = K; c.stroke(); c.restore();
}
export const POIGNEE = [207, -171], POIGNEES_T = [[169, -173], [266, -170]], PIED = [140, -32];
export function motocross(c, o = {}) { // o: rot, turn, col, num
  const C = MOTOS[o.col || 'blanc'], W = '#f7f5ef', rot = o.rot || 0;
  // arrière-plan
  if (o.turn) { line(c, [[262, -142], [318, -48]], 13, K); line(c, [[262, -142], [318, -48]], 7, W); roueTournee(c, 335, -4, rot); }
  poly(c, [[-4, -116], [34, -96], [40, -82], [24, -80], [-2, -98]], '#26252a'); // silencieux
  roue(c, 0, 0, 67, rot, true); bar(c, [0, 1], [96, -19], 17, W); ring((c.save(), c), 5.5, '#c9c7c2', 2.6); c.restore();
  // moteur
  poly(c, [[168, -90], [196, -50], [188, 2], [126, -6], [106, -44], [112, -84]], '#6d6c6f');
  poly(c, [[190, -58], [206, -50], [212, -20], [200, 6], [184, 12], [178, -4], [190, -22]], '#34333a'); line(c, [[196, -42], [204, -22]], 3, '#77767c');
  for (let i = 0; i < 4; i++) line(c, [[138, -82 + i * 9], [172 + i * 4, -80 + i * 10]], 2.6);
  poly(c, [[118, -44], [150, -52], [172, -34], [166, -8], [134, -4], [116, -20]], '#58575b'); c.save(); c.translate(150, -26); ring(c, 15, '#8c8b8e', 2.8); ring(c, 9, W, 2.8); c.restore();
  // cadre
  poly(c, [[112, -92], [124, -92], [116, -42], [124, -10], [160, 2], [188, 0], [196, 8], [160, 14], [118, 2], [102, -38]], W);
  poly(c, [[88, -58], [104, -52], [108, -18], [96, -4], [84, -14], [94, -32]], '#26252a'); line(c, [[92, -46], [102, -30]], 2.5, '#77767c');
  line(c, [[150, -112], [120, -60]], 9, K); line(c, [[150, -112], [120, -60]], 4, '#8c8b8e');
  // plaque latérale
  poly(c, [[4, -124], [56, -116], [114, -96], [110, -58], [88, -50], [58, -54], [28, -78]], W);
  c.save(); c.translate(70, -84); c.rotate(.2); c.font = '31px Lilita'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = K; c.fillText(o.num || '01', 0, 0); c.restore();
  // selle + coque arrière
  poly(c, [[14, -133], [70, -126], [122, -126], [172, -138], [176, -126], [126, -104], [104, -98], [40, -116]], '#1c1b20');
  poly(c, [[-42, -136], [16, -134], [66, -118], [112, -101], [106, -90], [60, -106], [8, -120]], C.a); line(c, [[-20, -131], [20, -126], [70, -109]], 2.2, C.d);
  // ouïes / réservoir
  poly(c, [[150, -116], [176, -134], [204, -138], [232, -108], [222, -78], [214, -56], [200, -62], [194, -50], [180, -80], [162, -92]], C.a);
  poly(c, [[170, -118], [200, -124], [190, -110], [210, -108], [186, -76], [190, -96], [172, -98]], '#1c1b20', 2); line(c, [[212, -116], [214, -80]], 2.4, C.d); poly(c, [[162, -142], [176, -146], [180, -134], [166, -131]], '#26252a', 2.6);
  // avant
  if (!o.turn) {
    roue(c, 300, 0, 70, rot * .96 + 1, false); poly(c, [[262, 8], [276, 2], [286, 22], [274, 34], [260, 26]], '#1c1b20', 2.6);
    poly(c, [[236, -128], [258, -136], [298, -128], [338, -98], [296, -114], [262, -116], [246, -100]], C.a); line(c, [[252, -126], [294, -121]], 2.2, C.d);
    bar(c, [212, -156], [272, -50], 13, W); poly(c, [[262, -62], [278, -71], [310, 0], [300, 10], [290, 2]], C.a); line(c, [[274, -54], [298, -4]], 2.2, C.d); bar(c, [222, -120], [240, -131], 15, W); bar(c, [206, -152], [224, -162], 14, W);
    poly(c, [[216, -166], [232, -152], [250, -122], [238, -116], [222, -138]], C.a); line(c, [[214, -160], [204, -172], [190, -174]], 10, K); line(c, [[214, -160], [204, -172]], 4.5, W); c.save(); c.translate(300, 0); ring(c, 6, '#c9c7c2', 2.6); c.restore();
  } else {
    poly(c, [[246, -118], [282, -132], [330, -126], [372, -100], [326, -108], [288, -104], [262, -94]], C.a); line(c, [[268, -116], [322, -117]], 2.2, C.d);
    bar(c, [222, -132], [290, -50], 14, W); bar(c, [280, -62], [332, 8], 21, C.a); line(c, [[290, -56], [328, -4]], 2.2, C.d); bar(c, [216, -126], [236, -142], 17, W);
    line(c, [[196, -166], [182, -176], [164, -173]], 11, K); line(c, [[200, -164], [184, -175]], 4.5, W); line(c, [[252, -168], [270, -174]], 11, K);
    c.save(); c.translate(228, -152); c.rotate(.32); c.beginPath(); c.roundRect(-37, -23, 74, 46, 20); c.fillStyle = C.a; c.fill(); c.strokeStyle = K; c.lineWidth = LW; c.stroke(); c.font = '27px Lilita'; c.fillStyle = C.n || W; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(o.num || '01', 0, 1); c.restore();
  }
}
// Articulations du pilote pour une pose (repère : axe arrière, y négatif = haut)
export function joints(p, a, turn) {
  const ca = Math.cos(a), sa = Math.sin(a), w = ([x, y]) => [x * ca + y * sa, -x * sa + y * ca];
  const g = turn ? POIGNEES_T.map(w) : [w(POIGNEE), w(POIGNEE)]; let hip, sh, head, f = w(PIED), f2 = f, h = g[0], h2 = g[1], bow = 11, r2 = -a, hrot = 0;
  if (p === 'sol') { hip = w([70, -140]); sh = [hip[0] - 94, hip[1] + 34]; head = [sh[0] - 62, sh[1] - 40]; h2 = g[0]; h = [sh[0] - 30, Math.min(58, sh[1] + 128)]; bow = -14; hrot = -.6; }
  else {
    const lv = p === 'leve'; hip = w(lv ? [64, -178] : [56, -134]); if (lv) hip[0] -= 10; let an = lv ? .3 - a * .25 : .05 - a * .42;
    for (let i = 0; i < 40; i++) { sh = [hip[0] + Math.sin(an) * 104, hip[1] - Math.cos(an) * 104]; if (Math.hypot(h[0] - sh[0], h[1] - sh[1]) < 122 && Math.hypot(h2[0] - sh[0], h2[1] - sh[1]) < 150) break; an += .03; }
    head = [sh[0] + 2 + 30 * Math.sin(an), sh[1] - 74 + 18 * an]; if (lv) bow = 14; if (turn) { f2 = w([8, -112]); r2 = 1.2 - a; }
  }
  return { hip, sh, head, h, h2, f, f2, bow: [bow], r2: [r2], hrot: [hrot] };
}
// o: x, y(sol), s, ang, rot, turn, pose, T, de:{pose,turn} + k (0..1) = passage fluide depuis une autre pose, lag:[x,y] = inertie du buste, back = regarde derrière
export function equipage(c, o) {
  const a = o.ang || 0, ca = Math.cos(a), T = o.T || TEINTES.noir, t = G.t, k = o.k ?? 1, q = joints(o.pose || 'assis', a, o.turn);
  if (o.de && k < 1) { const z = joints(o.de.pose, a, o.de.turn); for (const n in q) q[n] = q[n].map((v, i) => z[n][i] + (v - z[n][i]) * k); }
  const turn = k < .5 && o.de ? o.de.turn : o.turn, sol = (k < .5 && o.de ? o.de.pose : o.pose) === 'sol', L = o.lag || [0, 0]; q.sh = [q.sh[0] + L[0] * .6, q.sh[1] + L[1] * .6]; q.head = [q.head[0] + L[0], q.head[1] + L[1] + Math.sin(t * 11) * 1.5];
  c.save(); c.translate(o.x, o.y); c.scale(o.s, o.s); if (o.ombre !== false) { c.fillStyle = 'rgba(0,0,0,.16)'; c.beginPath(); c.ellipse(140 * ca, 2, 90 + 130 * Math.abs(ca), 9, 0, 0, 7); c.fill(); } c.translate(0, -68);
  arm(c, [q.sh[0] + 6, q.sh[1]], q.h2, sol ? -1 : 1, T); leg(c, [q.hip[0] + 4, q.hip[1]], q.f2, -1, T, q.r2[0]);
  c.save(); c.rotate(-a); motocross(c, { rot: o.rot, turn, col: o.col, num: o.num }); c.restore();
  torso(c, q.hip, q.sh, q.bow[0], T); leg(c, q.hip, q.f, -1, T, -a);
  c.save(); c.translate(q.head[0], q.head[1]); if (o.back) c.scale(-1, 1); tete(c, 0, 0, 39, T, (o.back ? -1 : 1) * q.hrot[0] + (o.look || 0)); c.restore(); arm(c, q.sh, q.h, 1, T); c.restore();
  return { main: [o.x + q.h[0] * o.s, o.y + (q.h[1] - 68) * o.s], sol: sol && k > .97 };
}
