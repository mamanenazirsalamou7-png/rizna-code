// ÉPISODE 1, 60 s : un vieux camion poursuit la moto. Le camion reste FIXE à l'image, l'écart est constant, le pilote regarde toujours devant.
// node src/ep_un_camion.mjs i n out.mp4 | planche | json dossier | controle | liste
import { fileURLToPath } from 'url'; import { film } from './scene_moto.mjs'; import { G, K as KF, txt, pop } from './core.mjs'; G.sansTexte = true;
const FIN = 56.8, MOTO = 735, ECART = 285;
const L = [
  ['leve', .7, { turn: 1, a: .62 }], ['sol', 1.5, { turn: 1, a: 1.28 }], ['superman', 1.4, { H: 430, a: .28 }], ['surf', 1.9, { a: .05 }], ['assis', 1.25, { H: 410, a: .3, tours: 1 }], ['sieste', 2, { a: .5 }], ['talons', 1.2, { H: 390, a: .3 }],
  ['equilibre', 2, { a: .03 }], ['assis', .7, { turn: 1, a: 1.15 }], ['sol', 1.2, { turn: 1, a: 1.3 }], ['assis', 1.6, { H: 560, a: .3, tours: 2 }], ['court', 1.9, { a: .04 }], ['salto', 1.15, { a: .03 }], ['leve', .6, { turn: 1, a: .62 }],
  ['leve', 1.3, { H: 420, a: .15, plat: 2 }], ['ski', 1.9, { a: .05 }], ['superman', 1.5, { H: 540, a: .28, tours: 1 }], ['surf', 1.8, { a: .42 }], ['assis', 1.25, { H: 430, a: .2, tours: -1 }],
  ['assis', 1, { a: .95, nitro: 1, turbo: 1 }], ['assis', 1.9, { H: 560, a: .3, tours: 3 }], ['sol', 1.4, { turn: 1, a: 1.3 }], ['equilibre', 1.7, { a: .4 }], ['assis', 1.5, { H: 540, a: .3, tours: 1, plat: 1 }], ['leve', 1, { a: -.72 }],
  ['mains', 1.2, { a: .6 }], ['superman', 1.4, { H: 470, a: .28 }], ['sol', 1.3, { turn: 1, a: 1.3, drapeau: 1 }], ['surf', 1.5, { a: .05 }], ['assis', 2.1, { H: 570, a: .3, tours: 4 }],
];
const fixe = L.reduce((a, [, d, o]) => a + (o.H ? d + .22 : 0), 0), k = (FIN - fixe) / L.reduce((a, [, d, o]) => a + (o.H ? 0 : d), 0), EV = []; let t = 0;
for (const [p, d, o] of L) { const D = o.H ? d : d * k; EV.push({ t, p, d: D, o, n: p, on: true }); t += D; if (o.H) { EV.push({ t, p: 'assis', d: .22, o: { a: .3 }, n: '', on: true }); t += .22; } } EV.push({ t, p: 'mains', d: 60 - t, o: { a: .62 }, n: '', on: true });
const TB = EV.find(e => e.o.turbo).t, DR = EV.find(e => e.o.drapeau).t;
const C = { gris: { nez: 212, g: [0, ECART, 60, ECART], y: [0, 1030, 60, 1030], frein: [], poings: [5.2, 13.4, 21.5, 29.6, TB + 5, TB + 11],
  klax: [[.5, .9], [4.6, .3], [5, .3], [9.3, .7], [13, .22], [13.35, .22], [13.7, .6], [18.6, .8], [21.2, .3], [25.3, 1], [29.2, .25], [29.6, .25], [33, .7], [TB - .1, 1.4], [TB + 4.6, .3], [TB + 5, .5], [TB + 10, .9]], turbo: [[TB - .2, 3.4]], chaud: DR - 1.6, drapeau: DR,
  son: [0, 330, 1.6, 420, 4.4, 480, 5.2, 400, 8, 500, 9.4, 400, 11, 520, 13.6, 400, 16, 520, 18.8, 390, 21, 470, 25.5, 380, 28, 500, 33, 420, TB - .8, 520, TB + .2, 240, TB + 3, 300, TB + 4, 480, DR - 1.5, 420, DR + 2, 620, 60, 720] } };
function textes(c, t) {
  const M = (a, d, s, x, y, z, o = {}) => { if (t >= a && t < a + d) txt(c, s, x, y, z, { ow: z * .22, ...o, sc: pop(t, a, .25) * (1 - Math.max(0, t - a - d + .14) / .14) }); };
  M(TB, 1.5, 'MODE TURBO !', 540, 1310, 120, { fill: '#ffb31a', rot: Math.sin(t * 40) * .015 }); M(TB + 1.6, 1.7, 'TOUJOURS DEVANT !', 540, 1310, 104); M(DR + .2, 2, 'LE CAMION ABANDONNE !', 540, 1310, 86);
  if (t > FIN + .3) { txt(c, 'QUI PEUT', 540, 330, 120, { ow: 26, sc: pop(t, FIN + .3, .3) }); txt(c, 'LE DÉPASSER ?', 540, 460, 118, { ow: 26, fill: '#ffe14a', sc: pop(t, FIN + .7, .3) }); }
}
const EP = { id: 'un_camion', EV, X: () => MOTO, YB: () => 1060, C, textes }; export const scene = fond => { C.gris.drapeau = C.gris.chaud = undefined; return film({ ...EP, fond, importe: true }); };
if (process.argv[1] === fileURLToPath(import.meta.url)) if (process.argv[2] === 'liste') console.log(EV.filter(e => e.n).map(e => (e.t + e.d * .45).toFixed(1)).join(' ')); else await film(EP);
