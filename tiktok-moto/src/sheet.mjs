import { createCanvas, G } from './core.mjs'; import * as A from './actors.mjs'; import fs from 'fs';
const cv = createCanvas(2000, 1900), c = cv.getContext('2d'); c.fillStyle = '#e8c98f'; c.fillRect(0, 0, 2000, 1900); G.t = 1.23;
const S = A.STY; const b = (x, y, sty, ang, o = {}) => A.bike(c, { x, y, s: 1.1, ang, rot: .4, sty, eyes: 'cool', ...o });
b(120, 520, S.red, .05); b(620, 520, S.red, 1.05, { flame: 1 }); b(980, 520, S.green, .05); b(1500, 520, S.green, 1.0, { hands: 'up', eyes: 'happy' });
b(120, 1060, S.orange, .05); b(560, 1060, S.orange, .95, { stand: 1, legOut: 1 }); b(1000, 1060, S.orange, .9, { eyes: 'wow', look: -1 }); A.mamie(c, { x: 1500, y: 1060, s: 1.1, ang: 1.1, rot: 1, shades: 1, flame: 1 });
A.mamie(c, { x: 1560, y: 560 + 1000, s: 1.1, ang: .03, rot: 1, wave: 1 });
A.taxi(c, { x: 40, y: 1480, s: .8, rot: 1, e: 'wow' }); A.minibus(c, { x: 740, y: 1560, s: .8, rot: 1, goat: {} }); A.runner(c, { x: 1450, y: 1860, s: 1, sty: S.orange, hold: [110, -200] }); A.truck(c, { x: 40, y: 1880, s: .8, rot: 1, horn: 1 });
fs.writeFileSync(process.argv[2], cv.toBuffer('image/jpeg', 88));
