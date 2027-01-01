// Étape 1 : fiches personnages. node src/fiches.mjs <dossier>
import { createCanvas, G, W, H, ink, circ, txt, INK, mix } from './core.mjs'; import * as A from './actors.mjs'; import * as B from './corps.mjs'; import fs from 'fs';
const out = process.argv[2]; fs.mkdirSync(out, { recursive: true }); const cv = createCanvas(W, H), c = cv.getContext('2d'); G.t = 1.05;
const bg = (c1, c2) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(255,255,255,.13)'; for (let i = 0; i < 16; i++) { c.beginPath(); c.moveTo(350, 800); c.arc(350, 800, 1900, i * Math.PI / 8, i * Math.PI / 8 + .2); c.fill(); } };
const at = (x, y, s, f) => { c.save(); c.translate(x, y); c.scale(s, s); f(); c.restore(); };
const card = (x, y, w, h, col, r = 40) => { c.beginPath(); c.roundRect(x + 8, y + 12, w, h, r); c.fillStyle = 'rgba(20,10,20,.3)'; c.fill(); c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = col; c.fill(); c.strokeStyle = INK; c.lineWidth = 8; c.stroke(); };
const save = n => fs.writeFileSync(`${out}/${n}.jpg`, cv.toBuffer('image/jpeg', 92));
const L = [
  { f: '1_tonton_moustache', n: 1, name: 'TONTON MOUSTACHE', c: ['#ffb199', '#e8474f'], sty: 'red', fig: B.tonton, s: 1.72, tag: ['Le patron de la route.', 'Toujours fier,', 'jamais un casque à sa taille.'], ex: [['cool', 'FIER'], ['happy', 'CONTENT'], ['wow', 'CHOQUÉ'], ['angry', 'EN COLÈRE']] },
  { f: '2_dents_blanches', n: 2, name: 'DENTS BLANCHES', c: ['#c6ffb0', '#21a856'], sty: 'green', fig: B.dents, s: 1.3, tag: ['Le beau gosse du quartier.', 'Il sourit tout le temps,', 'même quand ça va mal.'], ex: [['cool', 'CHARMEUR'], ['happy', 'MORT DE RIRE'], ['wow', 'PANIQUÉ'], ['sad', 'TRISTE']] },
  { f: '3_le_fou', n: 3, name: 'LE FOU', c: ['#bfe3ff', '#2f7fe0'], sty: 'orange', fig: B.fou, s: 1.62, tag: ['Aucune peur, aucun cerveau.', 'Il tombe souvent,', 'il remonte toujours.'], ex: [['cool', 'NORMAL (OUI)'], ['happy', 'HEUREUX'], ['wow', 'IL TOMBE'], ['sad', 'IL A MAL']] },
  { f: '4_mamie', n: 4, name: 'MAMIE', c: ['#ffd0ea', '#d93a95'], fig: () => B.mamie2(c, 'angry'), s: 1.78, tag: ['Douce… jusqu’à ce qu’on la double.', 'Sa sandale ne rate', 'jamais sa cible.'], ex: [['', 'GENTILLE'], ['happy', 'ELLE RIGOLE'], ['angry', 'ATTENTION !'], ['shades', 'MODE COURSE']] },
];
for (const q of L) {
  bg(...q.c); const col = mix(q.c[1], '#1d1613', .12);
  card(70, 70, W - 140, 150, col, 46); circ(c, 150, 145, 92, '#fff', 9); txt(c, String(q.n), 150, 145, 132, { ow: 0, fill: col }); txt(c, q.name, 620, 145, q.n === 1 ? 76 : 84, { ow: 15 });
  at(345, 1090, q.s, () => q.fig(c, q.ex[0][0]));
  q.ex.forEach(([e, l], i) => { const x = 866, y = 350 + i * 232; card(x - 130, y - 108, 290, 190, i % 2 ? '#fff6e0' : '#ffffff', 34); c.save(); c.beginPath(); c.roundRect(x - 126, y - 104, 282, 182, 30); c.clip(); at(x + 12, y - 6, q.n === 4 ? 1.55 : 1.28, () => q.n === 4 ? A.mamieHead(c, e === 'shades', e) : A.helmet(c, A.STY[q.sty], e)); c.restore(); txt(c, l, x + 15, y + 92, 38, { ow: 11, fill: '#ffe14a' }); });
  card(60, 1180, W - 120, 160, '#fffaf0', 36); [q.tag[0], q.tag[1] + ' ' + q.tag[2]].forEach((s, i) => txt(c, s, W / 2, 1226 + i * 62, i ? 42 : 50, { font: 'Lilita', ow: 0, fill: i ? INK : col }));
  const by = 1850; c.fillStyle = '#6f6b78'; c.fillRect(0, by - 34, W, 120); ink(c, `M -10 ${by - 34} L ${W + 10} ${by - 34}`, null, { lw: 6 });
  txt(c, 'SA MACHINE', 830, 1560, 54, { ow: 12 });
  if (q.n === 4) A.mamie(c, { x: 330, y: by, s: .98, ang: .05, rot: 1, shades: 1 }); else A.bike(c, { x: 330, y: by, s: .98, ang: .05, rot: .4, sty: A.STY[q.sty], eyes: q.n === 2 ? 'happy' : 'cool' });
  save(q.f);
}
// photo de famille
bg('#ffe9a8', '#ff8a4c'); txt(c, 'LA FAMILLE', 540, 150, 130, { ow: 24, rot: -.03 }); txt(c, 'Étape 1 : les personnages', 540, 262, 50, { font: 'Lilita', fill: '#ffe14a', ow: 13 });
const lab = (n, s, x, y, col) => { c.font = '40px Lucky'; const w = c.measureText(s).width + 50; card(x - w / 2, y - 32, w, 62, col, 20); txt(c, s, x, y, 40, { ow: 9 }); };
at(290, 950, 1.0, () => B.dents(c, 'happy')); at(780, 950, 1.14, () => B.fou(c, 'cool')); lab(2, 'DENTS BLANCHES', 290, 1006, '#1fae4a'); lab(3, 'LE FOU', 780, 1006, '#ff7a12');
at(270, 1625, 1.2, () => B.tonton(c, 'cool')); at(800, 1625, 1.2, () => B.mamie2(c, 'happy')); lab(1, 'TONTON MOUSTACHE', 250, 1685, '#e4202c'); lab(4, 'MAMIE', 800, 1685, '#d6249f'); at(560, 1800, .6, () => B.chevre(c)); lab(5, 'LA CHÈVRE', 540, 1856, '#7a5a3a'); save('0_la_famille');
