// Petit test animé (route simple, sans décor) : node src/test_moto.mjs sortie.mp4
import { createCanvas, G, K, W, H } from './core.mjs'; import { equipage } from './motocross.mjs'; import { spawn } from 'child_process'; import { once } from 'events';
const cv = createCanvas(W, H), c = cv.getContext('2d'), D = 9, F = 30, ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', F, '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', process.argv[2]], { stdio: ['pipe', 'inherit', 'inherit'] });
for (let f = 0; f < D * F; f++) {
  const t = f / F, V = 1500; G.t = t; G.boil = Math.floor(t * 9) % 4; c.fillStyle = '#b89760'; c.fillRect(0, 0, W, H); c.fillStyle = '#8b8984'; c.fillRect(0, 900, W, 330); c.fillStyle = '#15130f'; c.fillRect(0, 898, W, 4); c.fillRect(0, 1228, W, 4); c.strokeStyle = '#3a2a18'; c.lineWidth = 4;
  for (let i = 0; i < 26; i++) { const y = (i * 617) % 1900, x = W + 200 - ((t * V + i * 353) % (W + 400)); c.beginPath(); c.moveTo(x, y); c.lineTo(x + 30 + i * 3, y + 3); c.stroke(); }
  const pose = t < 2.6 ? 'assis' : t < 5.2 ? 'leve' : t < 7.4 ? 'sol' : 'assis', turn = t > 2.6 && t < 7.4;
  const ang = K(t, [0, .02, .8, .05, 1.6, .75, 2.6, .7, 3.4, .55, 5.0, .7, 5.6, 1.25, 7.0, 1.28, 7.6, .7, 8.6, .02, 9, .02]) + Math.sin(t * 6) * .03;
  equipage(c, { x: K(t, [0, 250, 2, 330, 5, 380, 6, 500, 7.2, 500, 9, 250]), y: 1165, s: 1.45, ang, rot: t * V / 97, turn, pose }); if (!ff.stdin.write(Buffer.from(c.getImageData(0, 0, W, H).data.buffer))) await once(ff.stdin, 'drain');
} ff.stdin.end(); await once(ff, 'close');
