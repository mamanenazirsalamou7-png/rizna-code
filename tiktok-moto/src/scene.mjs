import { K, G, W, H, INK, txt, ink, circ, pop, smooth, clamp, lerp, rnd, P } from './core.mjs';
import { STY, bike, mamie, mamieHead, runner, taxi, minibus, truck, goat, face, helmet } from './actors.mjs';
import { world, foreground, puffs, scroll, setScroll, VEL } from './world.mjs';
export const SPEED = 1.3; // tempo de l'action (audio.py utilise la même valeur)
const END = 38.2; export const DUR = END / SPEED, FPS = 60;
// Ralenti dramatique quand Mamie double (30.5 -> 31.6)
const slow = t => t < 30.5 ? 0 : Math.min(t - 30.5, 1.1) * .62;
setScroll(t => VEL * (t - slow(t)) + (t > 31.6 ? (t - 31.6) * 650 : 0));
const Gy = 1262, Ly = 1112, R = d => d * Math.PI / 180, rot = (t, r = 80) => scroll(t) / r;
const wob = (t, a = 1, k = 0) => (Math.sin(t * 5.3 + k) * 1.6 + Math.sin(t * 11.7 + k) * .7) * a;
function gauge(c, x, y, s, a, t, t0, col) { // angle en direct
  const d = Math.round(a * 180 / Math.PI), k = pop(t, t0); if (k <= 0 || d < 6) return; c.save(); c.translate(x, y - 66 * s); c.globalAlpha = clamp(k);
  const r = 395 * s; c.strokeStyle = INK; c.lineWidth = 17; c.lineCap = 'round'; c.beginPath(); c.arc(0, 0, r, -a, 0); c.stroke(); c.strokeStyle = col; c.lineWidth = 9; c.stroke(); c.globalAlpha = 1;
  txt(c, d + '°', Math.cos(a * .5) * (r + 6), -Math.sin(a * .5) * r, 78, { fill: col, sc: k * (1 + .03 * Math.sin(t * 20)) }); c.restore();
}
function plate(c, n, name, col, t, t0, t1) { // carte du pilote
  const k = pop(t, t0) * (1 - smooth(t, t1 - .2, t1)); if (k <= .01) return; c.save(); c.translate(W / 2 - 20, 262); c.rotate(-.035 + Math.sin(t * 3) * .008); c.scale(k, k);
  c.font = '80px Lucky'; const w = c.measureText(name).width + 210, x = -w / 2; c.fillStyle = 'rgba(20,10,20,.35)'; c.beginPath(); c.roundRect(x + 8, -58, w, 136, 34); c.fill(); c.beginPath(); c.roundRect(x, -72, w, 136, 34); c.fillStyle = col; c.fill(); c.strokeStyle = INK; c.lineWidth = 9; c.stroke();
  circ(c, x + 78, -4, 82, '#fff', 9); txt(c, String(n), x + 78, -4, 118, { ow: 0, fill: col }); txt(c, name, x + 180, -4, 80, { align: 'left', ow: 13 }); c.restore();
}
function bubble(c, s, x, y, size, t, t0, t1, o = {}) { const k = pop(t, t0, .22) * (1 - smooth(t, t1 - .12, t1)); if (k > .01) txt(c, s, x, y, size, { sc: k * (1 + (o.shake ? rnd(Math.floor(t * 30)) * .06 : 0)), rot: o.rot || -.08, fill: o.fill || '#ffe14a' }); }
const heads = (c, x, y, i, s, t) => { c.save(); c.translate(x, y); c.scale(s, s); if (i === 3) mamieHead(c, true); else helmet(c, [STY.red, STY.green, STY.orange][i], 'happy'); c.restore(); };
export function draw(c, tOut) {
  const t = tOut * SPEED;
  G.t = t; G.boil = Math.floor(t * 9) % 4; c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#d9824a'; c.fillRect(0, 0, W, H); c.save();
  // --- caméra
  const z = K(t, [0, 1.16, .5, 1.05, 2.4, 1, 13.2, 1, 13.5, 1.05, 14.6, 1, 21.3, 1, 21.55, 1.1, 22.6, 1.03, 26.4, 1, 28.3, 1, 28.9, 1.04, 30.4, 1.08, 30.9, 1.13, 31.5, 1.15, 32.2, 1.02, 33.6, 1, 37, 1]);
  const cx = K(t, [0, 520, 21.3, 540, 21.6, 580, 24.4, 570, 25.2, 540, 30.4, 540, 30.9, 520, 31.5, 580, 32.2, 540]);
  const imp = (a, p, d = .35) => t > a && t < a + d ? p * (1 - (t - a) / d) : 0; const sh = 2 + imp(0, 14, .4) + imp(7.15, 14) + imp(13.42, 22, .5) + imp(21.4, 16, .7) + imp(30.5, 24, .6) + imp(32.9, 14, .4);
  const q = Math.floor(t * 40); c.translate(W / 2 + (rnd(q) - .5) * sh, 1235 + (rnd(q + 9) - .5) * sh); c.scale(z * 1.16, z * 1.16); c.translate(-cx, -1120);
  const bump = t > 12.2 && t < 14.6 ? 460 - (scroll(t) - scroll(13.42)) : null; world(c, t, face, { bump, nofans: t > 27.5 });
  const rt = rot(t);
  // ===== 1. TONTON MOUSTACHE x TAXI
  if (t < 9.4) {
    const a1 = R(K(t, [0, 34, .7, 58, 2.6, 62, 4.3, 77, 6.2, 79, 6.9, 48, 7.3, 40, 8.2, 26]) + wob(t)), x1 = K(t, [0, 400, 2.5, 440, 5, 470, 6.8, 390, 7.25, 390, 8.3, 1500]);
    if (t > 1.9) taxi(c, { x: K(t, [1.9, -900, 3.6, 230, 5.6, 330, 7, 240, 8, 60, 9.3, -900]), y: Ly + 4, s: 1, rot: rot(t, 54), e: t > 4.1 && t < 6.6 ? 'wow' : 'happy', e2: t > 4.1 ? 'wow' : '', b: Math.sin(t * 17) * 2 });
    gauge(c, x1, Gy, 1.18, a1, t, 1.0, '#ff5a5f'); puffs(c, t, 0, 8.2, b => [K(b, [0, 400, 2.5, 440, 5, 470, 6.8, 390, 7.25, 390, 8.3, 1500]) - 20, Gy]);
    if (t > 4.4) puffs(c, t, 4.4, 6.3, b => [x1 - 180, Gy - 18], { spark: 1, rate: 70, life: .4, drag: .35 });
    bike(c, { x: x1, y: Gy, s: 1.18, ang: a1, rot: rt, sty: STY.red, eyes: t > 4.2 && t < 6.4 ? 'happy' : 'cool', flame: t > 7.0 && t < 8.3 ? 1.1 : (t % 1.1 < .1 ? .7 : 0), nod: Math.sin(t * 8) * .05, look: t > 2.9 && t < 4 ? .8 : 0 });
    bubble(c, 'CLIC !', 850, 730, 84, t, 4.7, 5.5, { rot: .1, fill: '#fff' }); if (t > 4.7 && t < 4.82) { c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(-300, -300, 1700, 2600); }
    bubble(c, 'VROOOM !', 520, 700, 120, t, 7.15, 8.2, { shake: 1, rot: -.12 });
  }
  // ===== 2. DENTS BLANCHES x MINIBUS + chèvre
  if (t > 7.6 && t < 18.4) {
    const kx = [7.6, -520, 8.9, 300, 12, 460, 14.5, 440, 16.6, 460, 18.1, 1500], x = K(t, kx), a = R(K(t, [7.6, 8, 9.4, 12, 10.4, 58, 11.4, 64, 13.3, 62, 13.8, 50, 14.7, 70, 16.6, 66, 17.4, 30]) + wob(t, 1.1, 2));
    const bb = t0 => t > t0 && t < t0 + .5 ? Math.sin((t - t0) / .5 * Math.PI) : 0, h = bb(13.62), gb = t > 13.7 && t < 15.1 ? (t - 13.7) / 1.4 : -1;
    minibus(c, { x: K(t, [9.8, -1000, 12, 150, 15.2, 220, 16.4, 100, 17.8, -1000]), y: Ly + 6, s: .98, rot: rot(t, 58), b: Math.sin(t * 15) * 2.5 - h * 70, lb: -bb(13.72) * 50, jump: h, e: t > 13.4 && t < 15 || t > 11 && t < 12.2 ? 'wow' : '', gh: gb >= 0 ? 4 * gb * (1 - gb) * 220 : bb(13.62) * 20, goat: gb >= 0 ? { rot: -gb * Math.PI * 2, air: 1, bleat: 1 } : { head: Math.sin(t * 6) * .1, bleat: t > 11.3 && t < 11.9 } });
    gauge(c, x, Gy, 1.18, a, t, 10.2, '#4dff88'); puffs(c, t, 7.9, 18, b => [K(b, kx) - 20, Gy]);
    bike(c, { x, y: Gy, s: 1.18, ang: a, rot: rt, hop: bb(13.42) * 90, sty: STY.green, hands: t > 11 && t < 16.4 ? 'up' : 'bars', eyes: t > 13.4 && t < 14.1 ? 'wow' : t > 11 && t < 12.6 || t > 14.9 ? 'happy' : 'cool', flame: t > 16.7 ? 1 : 0 });
    bubble(c, 'SANS LES MAINS !', 540, 1392, 92, t, 11.1, 12.7, { rot: -.04, fill: '#4dff88' }); bubble(c, 'BOING !', 300, 640, 110, t, 13.5, 14.3, { shake: 1 }); bubble(c, 'BÊÊÊÊH !', 320, 560, 100, t, 14.3, 15.4, { shake: 1, rot: -.08, fill: '#fff' });
  }
  // ===== 3. LE FOU x CAMION
  if (t > 16.8 && t < 27.2) {
    const kx = [16.8, -520, 18.1, 420, 21.3, 460, 22.2, 520, 24.4, 540, 25.2, 460, 26, 460, 27.1, 1500], x = K(t, kx), a = R(K(t, [16.8, 20, 18.1, 52, 19.6, 60, 21.3, 62, 22, 50, 24.4, 48, 25, 62, 26, 58, 26.8, 20]) + wob(t, 1.2, 4));
    const off = t > 21.5 && t < 24.55; truck(c, { x: K(t, [18.4, -1300, 20.8, -330, 22.4, -120, 24.5, -260, 26, -1300]), y: Ly + 8, s: .98, rot: rot(t, 70), horn: t > 21.3 && t < 22.3, e: t > 21.9 && t < 24.6 ? 'wow' : '', b: Math.sin(t * 14) * 2 });
    gauge(c, x, Gy, 1.18, a, t, 18.7, '#ffb03a'); puffs(c, t, 17.1, 27, b => [K(b, kx) - 20, Gy]);
    const pose = { x, y: Gy, s: 1.18, ang: a, rot: rt, sty: STY.orange };
    if (off && t > 21.9 && t < 24.2) { // il court derrière sa moto
      const e = smooth(t, 21.9, 22.3); bike(c, { ...pose, norider: 1 }); const rx = x - 230, s = 1.12, seat = [x + 1.18 * (Math.cos(a) * -30 - Math.sin(a) * 160), Gy - 78 - 1.18 * (Math.sin(a) * -30 + Math.cos(a) * 160)];
      puffs(c, t, 21.9, 24.2, b => [K(b, kx) - 230, Gy + 4], { rate: 34, r: 22, life: .5 }); runner(c, { x: rx, y: Gy + 6, s, sty: STY.orange, hold: [(seat[0] - rx) / s, (seat[1] - Gy - 6) / s] });
    } else if (off) { // vol plané : chute / remontée
      const up = t > 24, u = up ? 1 - (t - 24.2) / .35 : (t - 21.5) / .4; bike(c, { ...pose, norider: 1 }); c.save(); c.translate(x - 40 - 190 * u, Gy - 200 - 200 * Math.sin(u * Math.PI) + 60 * u); c.rotate(-u * (up ? 1.2 : Math.PI * 2)); c.translate(0, 180); runner(c, { x: 0, y: 0, s: 1.12, sty: STY.orange, air: 1, hold: [120, -250 + Math.sin(t * 40) * 40] }); c.restore();
    } else bike(c, { ...pose, stand: smooth(t, 19, 19.5) * (1 - smooth(t, 24.5, 25)), legOut: t > 19.5 && t < 21.5, eyes: t > 21.3 && t < 21.6 || t > 24.5 && t < 25.3 ? 'wow' : 'cool', flame: t > 26 ? 1 : 0, nod: t < 21 ? Math.sin(t * 12) * .1 : 0 });
    bubble(c, 'DEBOUT !', 720, 570, 104, t, 19.5, 20.8, { rot: .07, fill: '#ffb03a' }); bubble(c, 'POOOOT !', 660, 520, 125, t, 21.35, 22.4, { shake: 1 }); bubble(c, 'ATTENDS-MOI !', 480, 590, 92, t, 22.6, 24.1, { rot: -.05, fill: '#fff' }); bubble(c, 'OUF...', 640, 640, 100, t, 25, 26, { fill: '#fff' });
  }
  // ===== 4. LES TROIS + MAMIE
  if (t > 25.9) {
    const st = -slow(t) * .0, S = .8, drop = smooth(t, 30.9, 31.6), back = K(t, [31.7, 0, 33.6, -1500]);
    const lookB = t > 29.0 && t < 30.5, sc = t > 28.9; const cfg = [[STY.red, 255, 1078, 0], [STY.green, 520, 1140, 1.3], [STY.orange, 800, 1084, 2.6]];
    for (const i of [0, 2, 1]) { const [sty, x0, y, k] = cfg[i]; const x = K(t, [25.95 + (2 - i) * .14, x0 - 1300, 27.1 + (2 - i) * .14, x0]) + back, a = R(lerp(60 + i * 4, 6, drop * (1 - .0)) + wob(t, 1.2, k) + (drop > 0 && drop < 1 ? Math.sin(t * 30) * 5 : 0)); if (x < -700) continue; puffs(c, t, 27, 33.4, b => [x - 10, y], { r: 20, rate: 18, life: .5 });
      bike(c, { x, y, s: S, ang: a, rot: rt + i, sty, eyes: sc ? 'wow' : 'happy', look: lookB ? -1 : 1, hands: t < 28.6 && i === 1 ? 'up' : 'bars' }); }
    // Mamie
    if (t > 28.7) {
      const kx = [28.7, -560, 29.7, 170, 30.4, 210, 30.9, 400, 31.6, 500, 32.3, 520, 34, 510, 37.4, 500, 37.95, 510, 38.2, 560], x = K(t, kx), a = R(K(t, [28.7, 2, 30.35, 2, 30.45, -3, 30.85, 60, 31.6, 74, 32.4, 80, 32.9, 88, 34, 84, 37.4, 78, 38.2, 60]) + wob(t, t > 30.4 ? .8 : .15)), s = 1.2;
      gauge(c, x, Gy + 24, s * .98, a, t, 31, '#ff7ad9'); puffs(c, t, 28.8, 39, b => [K(b, kx) - 20, Gy + 26], t > 30.4 ? { r: 46, rate: 34 } : { r: 16, rate: 9, col: '#e8e4dc' });
      if (t > 32.8) puffs(c, t, 32.8, 39, b => [x - 80, Gy + 6], { spark: 1, rate: 60, life: .4, drag: .3 });
      mamie(c, { x, y: Gy + 24, s, ang: a, rot: rt * 1.3, shades: t > 30.15, wave: t > 29.3 && t < 30.05, flame: t > 30.4 ? .8 + .3 * Math.sin(t * 25) : 0, bleat: t > 30.9 && t < 31.6 || t > 32.9 && t < 33.5, nod: t < 30 ? Math.sin(t * 9) * .05 : 0 });
      bubble(c, 'teuf teuf teuf', 400, 690, 72, t, 28.95, 29.45, { fill: '#fff' }); bubble(c, 'COUCOU !', 560, 690, 96, t, 29.45, 30.2, { rot: .06, fill: '#ff9be0' }); 
    }
  }
  foreground(c, t); c.restore();
  // --- textes à l'écran (zone sûre TikTok : haut > 150, droite < 930)
  if (t < 2.75) { const k = 1 + .12 * Math.max(0, 1 - t * 5), o = 1 - smooth(t, 2.45, 2.75); c.save(); c.translate(520, 300); c.scale(k * o, k * o); txt(c, 'QUI EST LE ROI', 0, -62, 122, { rot: -.03, ow: 22 }); txt(c, 'DE LA ROUE ARRIÈRE ?', 0, 66, 86, { rot: -.03, fill: '#ffe14a', ow: 18 }); c.restore(); }
  plate(c, 1, 'TONTON MOUSTACHE', '#e4202c', t, 2.85, 7.6); plate(c, 2, 'DENTS BLANCHES', '#1fae4a', t, 8.4, 16.9); plate(c, 3, 'LE FOU', '#ff7a12', t, 17.6, 26.3);
  if (t > 30.9 && t < 33.2) plate(c, 4, 'MAMIE', '#d6249f', t, 30.95, 33.2);
  if (t > 33.1) { // appel au commentaire
    const k = pop(t, 33.25); txt(c, 'TON NUMÉRO 1 ?', 510, 235, 118, { sc: k * (1 + .02 * Math.sin(t * 9)), fill: '#ffe14a', ow: 22, rot: -.02 });
    const cols = ['#e4202c', '#1fae4a', '#ff7a12', '#d6249f']; for (let i = 0; i < 4; i++) { const p = pop(t, 33.55 + i * .16), x = 168 + i * 228, y = 440 + Math.sin(t * 5 + i) * 6; if (p <= 0) continue; c.save(); c.translate(x, y); c.scale(p, p); c.beginPath(); c.roundRect(-100, -98, 200, 200, 38); c.fillStyle = cols[i]; c.fill(); c.strokeStyle = INK; c.lineWidth = 9; c.stroke(); heads(c, i === 3 ? 0 : -4, i === 3 ? 22 : 10, i, i === 3 ? 1.75 : 1.35, t); circ(c, -78, -80, 40, '#fff', 7); txt(c, String(i + 1), -78, -80, 58, { ow: 0, fill: cols[i] }); c.restore(); }
    const p = pop(t, 34.4); txt(c, 'DIS-LE EN COMMENTAIRE', 510, 620, 72, { sc: p, ow: 15 });
  }
  // raccord de boucle : balayage rapide
  const e = smooth(t, END - .22, END); if (e > 0) { c.fillStyle = '#fff'; c.globalAlpha = e * .9; c.fillRect(0, 0, W, H); c.globalAlpha = 1; }
}
