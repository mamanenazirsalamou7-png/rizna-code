import { createCanvas, G, txt } from './core.mjs'; import { chien, chat } from './chien.mjs'; import fs from 'fs';
const cv = createCanvas(1920, 1350), c = cv.getContext('2d'); c.fillStyle = '#fdfcfa'; c.fillRect(0, 0, 1920, 1350);
const L = [['GALOP', { ph: .0 }], ['GALOP', { ph: .25 }], ['GALOP', { ph: .5 }], ['GALOP', { ph: .75 }], ['IL SAUTE', { pose: 'vole', ang: -.15, y: -40 }], ['IL FREINE', { pose: 'freine' }], ['ASSIS', { pose: 'assis' }], ['PIPI', { pose: 'marche', leve: 1 }]];
L.forEach(([n, o], i) => { const x = 250 + (i % 4) * 470, y = 370 + Math.floor(i / 4) * 440, t = 1 + i * .13; G.boil = i % 4; chien(c, { s: 1, t, ...o, x, y: y + (o.y || 0), lift: -(o.y || 0) }); txt(c, n, x, y + 48, 34, { fill: '#15130f', ow: 0 }); });
[0, .25, .5, .75].forEach((p, i) => chat(c, { x: 250 + i * 470, y: 1250, s: 1.1, t: 1 + i * .2, ph: p, regarde: i === 3 })); fs.writeFileSync(process.argv[2], cv.toBuffer('image/jpeg', 92));
