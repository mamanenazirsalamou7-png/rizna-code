// node src/rendu.mjs planche | test
import { createRequire } from 'module';
import { spawn, execSync } from 'child_process';
import { once } from 'events';
import { homme, teteHomme } from './homme.mjs';
import { souris, complice } from './souris.mjs';
const { chromium } = createRequire(process.env.NODE_PATH_PW || execSync('npm root -g').toString().trim() + '/')('playwright');
const mode = process.argv[2] || 'planche', L = 1080, H = 1920;
const nav = await chromium.launch(), page = await nav.newPage({ viewport: { width: L, height: H } });
await page.setContent('<body style="margin:0"></body>');
const svg = (c) => `<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${H}" viewBox="0 0 ${L} ${H}"><defs><radialGradient id="f" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#d9b88c"/><stop offset="1" stop-color="#9a7248"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#f)"/>${c}</svg>`;
const place = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">${c}</g>`;
const photo = async (c, opt) => { await page.evaluate((h) => { document.body.innerHTML = h; }, svg(c)); return page.screenshot(opt); };
const scene = {
  homme: (o) => place(45, 190, 1.1, homme(o)) + '',
  portrait: (o) => place(-585, 120, 2.5, homme(o)),
  souris: (o) => place(0, 420, .625, souris(o)),
  complice: (o) => place(-60, 720, 1.24, complice(o)),
};
if (mode === 'planche') {
  await photo(scene.homme({}), { path: 'rendu/1-homme.png' });
  await photo(scene.portrait({ bouche: 'sourire', sourcils: -4 }), { path: 'rendu/2-homme-portrait.png' });
  await photo(scene.souris({ bouche: 'cri' }), { path: 'rendu/3-souris.png' });
  await photo(scene.complice({}), { path: 'rendu/4-souris-complice.png' });
} else {
  const FPS = 12, out = 'rendu/test-personnages.mp4';
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', FPS, '-c:v', 'mjpeg', '-i', '-', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-r', 24, '-c:v', 'libx264', '-crf', 17, '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const plan = [['homme', 2.5], ['portrait', 3], ['souris', 3.5], ['complice', 2.5]];
  const mh = ['a', 'i', 'ferme', 'o', 'a', 'sourire', 'i', 'a', 'ferme', 'i', 'o', 'ferme'], ms = ['parle', 'cri', 'ferme', 'cri', 'parle', 'o', 'cri', 'ferme', 'grimace', 'parle'];
  for (const [nom, duree] of plan) for (let i = 0; i < duree * FPS; i++) {
    const k = i >> 1, yeux = i % 22 < 20 || i < 6, s = Math.sin(i * .9);
    const o = nom === 'souris' ? { bouche: ms[k % ms.length], yeux, queue: (i >> 2) % 2, angle: s * 2.5, regard: i % 30 > 18 ? 12 : -6 }
      : nom === 'complice' ? { bouche: k % 3 ? 'rire' : 'sourire', yeux, angle: s * 2, sourcils: k % 4 < 2 ? 14 : 0 }
      : { bouche: mh[k % mh.length], yeux, angle: s * 1.8, souffle: Math.sin(i * .5), sourcils: nom === 'homme' ? 8 : k % 6 < 3 ? -4 : 5, regard: i % 34 > 22 ? 4 : 0 };
    if (!ff.stdin.write(await photo(scene[nom](o), { type: 'jpeg', quality: 95 }))) await once(ff.stdin, 'drain');
  }
  ff.stdin.end(); await once(ff, 'close');
}
await nav.close();
