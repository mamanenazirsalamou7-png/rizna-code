// Machine de rendu : décors pré-calculés, 4 pages en parallèle, sons synthétisés.
import { createRequire } from 'module';
import { execSync } from 'child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { hasard } from './outils.mjs';
const { chromium } = createRequire(execSync('npm root -g').toString().trim() + '/')('playwright');
export const L = 1080, H = 1920, FPS = 24;
export const svg = (c, d = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${H}" viewBox="0 0 ${L} ${H}" style="position:absolute;inset:0"><defs>${d}</defs>${c}</svg>`;

// Chaque son : (t, r) => valeur, avec sa durée
const SONS = {
  coup: [.3, () => { let b = 0; return (t, r) => { const n = r() * 2 - 1; b += (n - b) * .12; return Math.sin(6.283 * (95 * t + 2.2 * (1 - Math.exp(-t * 40)))) * Math.exp(-t * 20) * .8 + Math.sin(1948 * t) * Math.exp(-t * 45) * .3 + b * Math.exp(-t * 55) * 1.3; }; }],
  fracas: [1.6, () => { let b = 0, c = 0; return (t, r) => { const n = r() * 2 - 1; b += (n - b) * .3; c += (n - c) * .03; const eclats = Math.pow(Math.abs(Math.sin(t * 61) * Math.sin(t * 37 + 1)), 6); return Math.sin(6.283 * (48 * t + 5 * (1 - Math.exp(-t * 18)))) * Math.exp(-t * 5) * 1.1 + b * Math.exp(-t * 9) * 1.5 + c * Math.exp(-t * 3) * 1.6 + b * eclats * Math.exp(-t * 2.2) * 1.6; }; }],
  pas: [.14, () => { let b = 0; return (t, r) => { b += ((r() * 2 - 1) - b) * .15; return Math.sin(6.283 * 75 * t) * Math.exp(-t * 32) * .55 + b * Math.exp(-t * 50) * .5; }; }],
  trot: [.05, () => (t, r) => (Math.sin(6.283 * 520 * t) * .25 + (r() * 2 - 1) * .14) * Math.exp(-t * 110)],
  couic: [.22, () => { let p = 0; return (t) => { p += (1500 + 900 * Math.sin(t * 24)) / 44100; return Math.sin(6.283 * p) * Math.sin(Math.PI * t / .22) * .26; }; }],
  souffle: [.28, () => { let b = 0; return (t, r) => { b += ((r() * 2 - 1) - b) * (.05 + t * .7); return b * Math.sin(Math.PI * t / .28) * .5; }; }],
  ressort: [.5, () => { let p = 0; return (t) => { p += (260 + 160 * Math.sin(t * 55) * Math.exp(-t * 5)) / 44100; return Math.sin(6.283 * p) * Math.exp(-t * 7) * .4; }; }],
  plouf: [.25, () => { let p = 0; return (t) => { p += (220 + 1900 * t) / 44100; return Math.sin(6.283 * p) * Math.exp(-t * 16) * .45; }; }],
};
function wav(fichier, duree, liste) {
  const sr = 44100, N = Math.round(duree * sr), s = new Float32Array(N), r = hasard(9);
  for (const [nom, t0, v = 1] of liste) { const [d, f] = SONS[nom], q = f(), o = Math.round(t0 * sr); for (let i = 0; i < d * sr && o + i < N; i++) s[o + i] += v * q(i / sr, r) * Math.min(1, (d * sr - i) / 400); }
  const b = Buffer.alloc(44 + N * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + N * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(sr, 24); b.writeUInt32LE(sr * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(N * 2, 40);
  s.forEach((x, i) => b.writeInt16LE(Math.round(Math.tanh(x * 1.1) * 30000), 44 + i * 2)); writeFileSync(fichier, b);
}
// image(t) -> { fond, css, avant } ; photos : [[t, fichier]]
export async function tourner({ fonds, image, duree, sons = [], photos = [], sortie }) {
  const nav = await chromium.launch(), creer = () => nav.newPage({ viewport: { width: L, height: H } }), p0 = await creer(), im = {};
  for (const [n, c] of Object.entries(fonds)) { await p0.setContent(`<body style="margin:0">${c}</body>`); im[n] = (await p0.screenshot({ type: 'jpeg', quality: 95 })).toString('base64'); }
  const html = `<body style="margin:0;overflow:hidden;background:#3a2415">${Object.entries(im).map(([n, b]) => `<img id="${n}" src="data:image/jpeg;base64,${b}" style="position:absolute;left:0;top:0;display:none">`).join('')}<div id="a"></div></body>`;
  const photo = async (pg, t, o) => { await pg.evaluate((m) => { for (const i of document.images) { i.style.display = i.id === m.fond ? '' : 'none'; i.style.transform = m.css; } document.getElementById('a').innerHTML = m.avant; }, image(t)); return pg.screenshot(o); };
  await p0.setContent(html);
  for (const [t, path] of photos) await photo(p0, t, { path });
  if (sortie) {
    const d = mkdtempSync(tmpdir() + '/film-'), total = Math.round(duree * FPS); let n = 0;
    await Promise.all([p0, await creer(), await creer(), await creer()].map(async (pg, j) => { if (j) await pg.setContent(html); while (n < total) { const i = n++; await photo(pg, i / FPS, { path: `${d}/${String(i).padStart(5, '0')}.jpg`, type: 'jpeg', quality: 94 }); } }));
    wav(d + '/s.wav', duree, sons);
    execSync(`ffmpeg -v error -y -framerate ${FPS} -i ${d}/%05d.jpg -i ${d}/s.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -crf 18 -preset fast -c:a aac -b:a 160k -shortest -movflags +faststart ${sortie}`);
    rmSync(d, { recursive: true });
  }
  await nav.close();
}
