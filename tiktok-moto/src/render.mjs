// node render.mjs sheet out.jpg t1 t2 ... | node render.mjs seg i n out.mp4
import { createCanvas, W, H } from './core.mjs'; import { draw, DUR, FPS } from './scene.mjs'; import fs from 'fs'; import { spawn } from 'child_process'; import { once } from 'events';
const [mode, ...a] = process.argv.slice(2); const cv = createCanvas(W, H), c = cv.getContext('2d');
if (mode === 'sheet') { const ts = a.slice(1).map(Number), n = Math.min(6, ts.length), k = 330 / W, o = createCanvas(n * 334, Math.ceil(ts.length / n) * 592), x = o.getContext('2d'); ts.forEach((t, i) => { draw(c, t); x.drawImage(cv, (i % n) * 334, Math.floor(i / n) * 592, 330, 587); }); fs.writeFileSync(a[0], o.toBuffer('image/jpeg', 90)); }
else if (mode === 'png') { draw(c, +a[1]); fs.writeFileSync(a[0], cv.toBuffer(a[0].endsWith('jpg') ? 'image/jpeg' : 'image/png', 92)); }
else { const i = +a[0], n = +a[1], N = Math.round(DUR * FPS), f0 = Math.floor(N * i / n), f1 = Math.floor(N * (i + 1) / n);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', FPS, '-i', '-', '-an', '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '21', '-threads', '1', a[2]], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = f0; f < f1; f++) { draw(c, f / FPS); if (!ff.stdin.write(Buffer.from(c.getImageData(0, 0, W, H).data.buffer))) await once(ff.stdin, 'drain'); } ff.stdin.end(); await once(ff, 'close'); }
