// Scène : le propriétaire (l'homme à l'afro) frappe à la porte.  node src/frappe.mjs [images]
import { createRequire } from 'module';
import { execSync } from 'child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { homme } from './homme.mjs';
import { p, nu, e, g, hasard } from './outils.mjs';
const { chromium } = createRequire(execSync('npm root -g').toString().trim() + '/')('playwright');
const L = 1080, H = 1920, FPS = 24, DUREE = 6.5, PLAN2 = 3.1;
const COUPS = [.35, .58, .81, 2.1, 2.3, 2.5, 2.7, 5.2, 5.38, 5.56, 5.74, 5.92];
const svg = (c, d = '') => `<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${H}" viewBox="0 0 ${L} ${H}" style="position:absolute;inset:0"><defs>${d}</defs>${c}</svg>`;

// --- Décor : la cour le soir, floue, puis le mur et la porte en perspective à droite
function cour() {
  const r = hasard(5), maison = (x, y, w, h, c, t, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><path d="M${x - 30} ${y}L${x + w / 2} ${y - 90}L${x + w + 30} ${y}Z" fill="${t}"/>` + f.map(([a, b]) => `<rect x="${x + a}" y="${y + b}" width="70" height="90" fill="#ffc862"/><rect x="${x + a + 32}" y="${y + b}" width="6" height="90" fill="#5a3418"/>`).join('');
  let feuilles = '';
  for (let i = 0; i < 60; i++) feuilles += e(120 + (r() - .5) * 420, 520 + (r() - .5) * 300, 40 + r() * 40, 30 + r() * 30, ['#2c3b22', '#3a4d2a', '#48602f'][i % 3]);
  return `<g filter="url(#flou)"><rect x="-60" y="-60" width="1200" height="2040" fill="url(#ciel)"/>${e(640, 300, 60, 60, '#ffe9b8')}${e(640, 300, 130, 130, '#ffdf9a', 0, 'opacity=".18"')}`
    + maison(330, 760, 380, 480, '#8a5a3a', '#4a2a22', [[50, 130], [240, 130]]) + maison(-120, 860, 360, 400, '#74492f', '#3c2320', [[210, 110]])
    + nu('M90 1260C110 1000 100 800 120 560L170 560C160 800 170 1000 200 1260Z', '#3c2a1e') + feuilles
    + `<rect x="-60" y="1230" width="1200" height="760" fill="url(#sol)"/>${e(300, 1400, 380, 30, '#5a3720', 0, 'opacity=".5"')}${e(760, 1560, 300, 24, '#5a3720', 0, 'opacity=".4"')}</g>`
    + `<rect width="1080" height="1920" fill="url(#chaud)"/>`;
}
const defs = `<filter id="flou" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="9"/></filter>
<linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26305c"/><stop offset=".35" stop-color="#7a4a68"/><stop offset=".62" stop-color="#e0875a"/></linearGradient>
<linearGradient id="sol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a06a40"/><stop offset="1" stop-color="#5c3820"/></linearGradient>
<radialGradient id="chaud" cx=".86" cy=".2" r=".6"><stop offset="0" stop-color="#ffb347" stop-opacity=".55"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
<radialGradient id="halo"><stop offset="0" stop-color="#ffc04d" stop-opacity=".6"/><stop offset="1" stop-color="#ffc04d" stop-opacity="0"/></radialGradient>
<linearGradient id="mur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9c7350"/><stop offset="1" stop-color="#c4966a"/></linearGradient>`;
// point du mur : u 0..1 (bord lointain -> proche), v 0..1 (haut -> bas)
const M = (u, v) => { const x = 820 + u * 300, h = -90 - u * 160, b = 1640 + u * 330; return `${x.toFixed(1)} ${(h + (b - h) * v).toFixed(1)}`; };
const quad = (u1, v1, u2, v2, f, w = 5) => p(`M${M(u1, v1)}L${M(u2, v1)}L${M(u2, v2)}L${M(u1, v2)}Z`, f, w);
const mur = () => quad(0, 0, 1, 1, 'url(#mur)', 6) + quad(0, .95, 1, 1, '#5d3c26') + p(`M${M(.04, .12)}l34 30l-10 26l26 34M${M(.03, .8)}l20 -26l-6 -30`, 'none', 3.5, '#6b4a30') + quad(.14, .2, 1.1, .975, '#5b3319', 6);
const porte = () => quad(.2, .225, 1.1, .97, '#8d5227', 5) + [.38, .56, .74, .92].map((u) => p(`M${M(u, .225)}L${M(u, .97)}`, 'none', 4, '#5b3319')).join('')
  + quad(.2, .33, 1.1, .375, '#6f3d1b', 5) + quad(.2, .84, 1.1, .885, '#6f3d1b', 5) + [.26, .48, .7, .9].map((u) => [.352, .862].map((v) => { const [x, y] = M(u, v).split(' ').map(Number); return e(x, y, 5, 7, '#2a1a10'); }).join('')).join('')
  + (() => { const [x, y] = M(.3, .62).split(' ').map(Number); return e(x, y, 17, 24, '#c99a3d', 5) + e(x - 4, y - 7, 5, 7, '#f6dc92'); })();
const lanterne = `${e(872, 190, 210, 210, 'url(#halo)')}${p('M905 96C880 88 870 100 870 124', 'none', 8, '#2a1a10')}${p('M846 130L896 130L904 222L838 222Z', '#ffcf66', 6)}${p('M842 130Q870 104 900 130ZM834 222h74v12h-74ZM870 130V222', '#2a1a10', 5)}${nu('M871 210C852 190 866 174 871 158C878 176 890 190 871 210Z', '#ff8a2a')}`;

function etat(t) {
  let k = 0, choc = 0;
  for (const c of COUPS) { const d = t - c; if (d >= -.1 && d < 0) k = Math.max(k, 1 + d / .1); else if (d >= 0 && d < .13) { k = Math.max(k, Math.min(1, 1 - (d - .05) / .08)); choc = Math.max(choc, 1 - d / .13); } }
  const i = Math.round(t * FPS), b = i >> 1, crie = (t > .95 && t < 2.05) || (t > PLAN2 && t < 4.3) || t > 5.15, ecoute = t >= 4.3 && t < 5.1;
  return { k, choc, i, crie, o: {
    frappe: k, souffle: Math.sin(i * .4), yeux: !(i % 60 > 56), regard: ecoute ? 8 : t > PLAN2 && t < 4.3 ? 0 : 6,
    bouche: crie ? ['a', 'i', 'a', 'o', 'i', 'a'][b % 6] : 'ferme', sourcils: ecoute ? 9 : crie ? -8 : -4, angle: ecoute ? 7 : crie ? Math.sin(b * 1.3) * 2.6 : choc * 2 } };
}
function image(t) {
  const { k, choc, i, o } = etat(t), sec = choc * (i % 2 ? 1 : -1);
  const pres = t >= PLAN2, z = pres ? 1.45 + (t - PLAN2) * .035 : 1 + t * .02; // léger zoom avant
  const cx = pres ? 640 : 600, cy = pres ? 640 : 900, px = pres ? 592 : 570, py = pres ? 830 : 920;
  const S = 1.16, X = -105, Y = 235, ix = X + 890 * S, iy = Y + 372 * S; // point d'impact
  const eclat = choc > .25 ? g(`translate(${ix} ${iy}) scale(${1.5 - choc * .5})`, ...[-150, -110, -70, -30, 10, 50, 100, 150].map((a) => { const c = Math.cos(a / 57.3), s = Math.sin(a / 57.3); return p(`M${c * 46} ${s * 46}L${c * 88} ${s * 88}`, 'none', 13) + p(`M${c * 46} ${s * 46}L${c * 88} ${s * 88}`, 'none', 7, '#fff3c4'); })) : '';
  const cam = `translate(${px + sec * 5} ${py + sec * 7}) scale(${z}) translate(${-cx} ${-cy})`;
  return { fond: `translate(${(px - cx) * .5}px,${(py - cy) * .5}px) scale(${1.05 + (z - 1) * .6})`,
    avant: svg(g(cam, mur(), g(`translate(${choc * 7} ${sec * 3})`, porte()), g(`rotate(${sec * 7} 905 96)`, lanterne), e(430, 1815, 330, 26, '#2a170c', 0, 'opacity=".45"'), g(`translate(${X} ${Y}) scale(${S})`, homme(o)), eclat), defs) };
}

const nav = await chromium.launch(), total = Math.round(DUREE * FPS);
const creer = async () => { const pg = await nav.newPage({ viewport: { width: L, height: H } }); return pg; };
const p0 = await creer();
await p0.setContent(`<body style="margin:0">${svg(cour(), defs)}</body>`);
const fond = (await p0.screenshot({ type: 'jpeg', quality: 95 })).toString('base64');
const page = async (pg) => pg.setContent(`<body style="margin:0;overflow:hidden;background:#5c3820"><img id="f" src="data:image/jpeg;base64,${fond}" style="position:absolute;left:0;top:0;transform-origin:50% 50%"><div id="a"></div></body>`);
const photo = async (pg, t, opt) => { const m = image(t); await pg.evaluate((m) => { document.getElementById('f').style.transform = m.fond; document.getElementById('a').innerHTML = m.avant; }, m); return pg.screenshot(opt); };
await page(p0);
await photo(p0, .82, { path: 'rendu/8-proprietaire-frappe.png' });
await photo(p0, 4.0, { path: 'rendu/9-proprietaire-crie.png' });
if (process.argv[2] !== 'images') {
  const d = mkdtempSync(tmpdir() + '/frappe-'); let n = 0;
  await Promise.all([p0, await creer(), await creer(), await creer()].map(async (pg, j) => { if (j) await page(pg); while (n < total) { const i = n++; await photo(pg, i / FPS, { path: `${d}/${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 94 }); } }));
  // Son original des coups : choc grave du bois + claquement bref
  const sr = 44100, N = Math.round(DUREE * sr), b = Buffer.alloc(44 + N * 2), s = new Float32Array(N), r = hasard(9);
  COUPS.forEach((c, j) => { const o = Math.round(c * sr), v = .8 + .2 * (j % 3 === 2); let bas = 0; for (let i = 0; i < sr * .3 && o + i < N; i++) { const t = i / sr, br = r() * 2 - 1; bas += (br - bas) * .12; s[o + i] += v * (Math.sin(6.283 * (95 * t + 2.2 * (1 - Math.exp(-t * 40)))) * Math.exp(-t * 20) * .8 + Math.sin(6.283 * 310 * t) * Math.exp(-t * 45) * .3 + bas * Math.exp(-t * 55) * 1.3 + br * Math.exp(-t * 400) * .4); } });
  b.write('RIFF', 0); b.writeUInt32LE(36 + N * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(sr, 24); b.writeUInt32LE(sr * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(N * 2, 40);
  s.forEach((x, i) => b.writeInt16LE(Math.round(Math.tanh(x * 1.1) * 30000), 44 + i * 2)); writeFileSync(d + '/s.wav', b);
  execSync(`ffmpeg -v error -y -framerate ${FPS} -i ${d}/%04d.jpg -i ${d}/s.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -crf 18 -preset fast -c:a aac -b:a 160k -shortest -movflags +faststart rendu/test-proprietaire.mp4`);
  rmSync(d, { recursive: true });
}
await nav.close();
