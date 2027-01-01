// LA GRANDE COURSE : les 3 équipes dans une seule vidéo, même route, sans coupure. Chaque équipe sort par l'avant (moto puis véhicule), la suivante arrive par derrière.
// node src/grande_course.mjs i n out.mp4 | planche s.jpg t… | info | controle
import { createCanvas, W, H, clamp } from './core.mjs'; import { bande } from './decor.mjs'; import { scene as s1 } from './ep_un_camion.mjs'; import { scene as s2 } from './ep_chien.mjs'; import { scene as s3 } from './ep_freestyle2.mjs'; import { spawn } from 'child_process'; import { once } from 'events'; import fs from 'fs';
const F = 60, V = 7000, BG = bande(), SC = [await s1(BG), s2(BG), await s3(BG)];
// g0 : instant global du début ; l0/l1 : portion jouée ; sM/sC : départ (temps local) de la moto / du véhicule vers l'avant
export const P = [{ g0: 0, l0: 0, l1: 60, sM: 57, sC: 58, entre: 0 }, { g0: 59.2, l0: 0, l1: 60, sM: 57.6, sC: 58.25, entre: 1 }, { g0: 117.9, l0: 1.8, l1: 59.6, sM: 57.35, sC: 57.95, entre: 1 }];
const FIN = P[2].g0 + P[2].l1 - P[2].l0, N = Math.round(FIN * F), sort = d => d <= 0 ? 0 : 250 * d + 620 * d * d, entree = d => { const q = 1 - clamp(d / 1.75, 0, 1); return -1180 * q * q; };
const DX = new Float64Array(N + 1); const actifs = g => P.map((p, i) => ({ p, i, l: p.l0 + g - p.g0 })).filter(q => q.l >= q.p.l0 && q.l < q.p.l1);
for (let f = 0; f < N; f++) { const a = actifs(f / F), d = a.find(q => q.i === 1); DX[f + 1] = DX[f] + V / F * (d ? SC[1].v(d.l) : 1); }
const off = q => { const e = q.p.entre ? entree(q.l - q.p.l0) : 0; return { offM: e + sort(q.l - q.p.sM), offC: e + sort(q.l - q.p.sC) }; };
const cv = createCanvas(W, H), c = cv.getContext('2d');
function frame(f) { actifs(f / F).forEach((q, k) => SC[q.i].frame(Math.min(3599, Math.round(q.l * F)), { c, fond: k === 0, dx: DX[f], ...off(q) })); }
const ar = process.argv.slice(2);
if (ar[0] === 'info') console.log(JSON.stringify({ P, FIN, N }));
else if (ar[0] === 'controle') { let n = 0, vide = 0; for (let f = 0; f < N; f++) { const a = actifs(f / F); if (!a.length) vide++; for (const q of a) { const o = off(q); if (o.offC > o.offM + .01) n++; } } console.log('durée', FIN, '| images sans équipe', vide, '| véhicule plus rapide que son meneur', n, '| décalage final', P.map(p => Math.round(sort(p.l1 - p.sC)))); }
else if (ar[0] === 'planche') { const ts = ar.slice(2).map(Number), n = 6, w = 320, h = 250, o = createCanvas(n * w, Math.ceil(ts.length / n) * h), d = o.getContext('2d'); ts.forEach((t, i) => { frame(Math.round(t * F)); d.drawImage(cv, 0, 360, 1080, 844, (i % n) * w, Math.floor(i / n) * h, w - 3, h - 3); }); fs.writeFileSync(ar[1], o.toBuffer('image/jpeg', 92)); }
else { const a = Math.round(N * ar[0] / ar[1]), b = Math.round(N * (+ar[0] + 1) / ar[1]), ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', F, '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-pix_fmt', 'yuv420p', '-threads', '1', ar[2]], { stdio: ['pipe', 'inherit', 'inherit'] }); for (let f = a; f < b; f++) { frame(f); if (!ff.stdin.write(Buffer.from(c.getImageData(0, 0, W, H).data.buffer))) await once(ff.stdin, 'drain'); } ff.stdin.end(); await once(ff, 'close'); }
