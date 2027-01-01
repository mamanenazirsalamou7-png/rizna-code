// Décor au cadrage de la référence : ciel 35 %, terre, route à mi-hauteur, grand premier plan. Bande répétée de 3240 px.
import { createCanvas, rnd, W, H } from './core.mjs';
export const SOL = 1000, LT_ = 3240; const K = '#15130f';
const wav = (x, s) => { const u = x / LT_ * Math.PI * 2; return Math.sin(u * 3 + s) * 13 + Math.sin(u * 7 + s * 2) * 9 + Math.sin(u * 13 + s * 3) * 5; };
export function bande() {
  const cv = createCanvas(LT_, H), c = cv.getContext('2d'); c.lineCap = c.lineJoin = 'round'; c.strokeStyle = K; c.lineWidth = 3.6;
  c.fillStyle = '#fdfcfa'; c.fillRect(0, 0, LT_, H);
  const nappe = (y, f, col, am = 1) => { c.beginPath(); c.moveTo(-20, H); for (let x = -20; x <= LT_ + 20; x += 12) c.lineTo(x, y + f(x) * am); c.lineTo(LT_ + 20, H); c.closePath(); c.fillStyle = col; c.fill(); c.stroke(); };
  nappe(655, x => wav(x, 1), '#82b87b');
  const dep = (fn) => { for (const o of [-LT_, 0, LT_]) { c.save(); c.translate(o, 0); fn(); c.restore(); } };
  const arbre = (x, s, m) => dep(() => { c.save(); c.translate(x, 708); c.scale(s * m, s); c.lineWidth = 3.6 / s;
    c.fillStyle = '#93de7c'; for (const [a, b, r] of [[-98, -232, 46], [-40, -288, 52], [34, -296, 56], [98, -246, 54], [112, -178, 44], [50, -200, 62], [-36, -226, 44]]) { c.beginPath(); c.arc(a, b, r, 0, 7); c.stroke(); } for (const [a, b, r] of [[-98, -232, 46], [-40, -288, 52], [34, -296, 56], [98, -246, 54], [112, -178, 44], [50, -200, 62], [-36, -226, 44]]) { c.beginPath(); c.arc(a, b, r - 1, 0, 7); c.fill(); }
    c.fillStyle = '#ab8b74'; c.beginPath(); c.moveTo(-6, 4); c.bezierCurveTo(-20, -60, -44, -110, -36, -178); c.lineTo(-84, -226); c.lineTo(-70, -234); c.lineTo(-28, -196); c.lineTo(-22, -248); c.lineTo(-8, -248); c.lineTo(-8, -176); c.bezierCurveTo(16, -214, 40, -216, 62, -214); c.bezierCurveTo(24, -196, -2, -160, 2, -118); c.bezierCurveTo(6, -60, 24, -30, 44, 4); c.closePath(); c.fill(); c.stroke();
    for (const [a, b] of [[60, -270], [88, -200], [-60, -290], [20, -320]]) { c.beginPath(); c.moveTo(a, b); c.quadraticCurveTo(a + 14, b - 7, a + 28, b - 7); c.stroke(); } c.restore(); });
  const touffe = (x, y, s) => dep(() => { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = '#2f5a31'; c.beginPath(); c.moveTo(-34, 0); c.lineTo(-44, -38); c.quadraticCurveTo(-30, -46, -24, -28); c.lineTo(-16, -62); c.lineTo(-7, -32); c.lineTo(8, -68); c.lineTo(12, -32); c.lineTo(30, -56); c.quadraticCurveTo(46, -44, 32, 0); c.closePath(); c.fill(); c.stroke(); c.restore(); });
  const cactus = x => dep(() => { c.save(); c.translate(x, 712); c.lineWidth = 38; c.strokeStyle = K; const t = () => { c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -170); c.moveTo(0, -70); c.quadraticCurveTo(-54, -66, -52, -124); c.moveTo(0, -50); c.quadraticCurveTo(54, -50, 50, -100); c.stroke(); }; t(); c.lineWidth = 31; c.strokeStyle = '#4c9a55'; t(); c.restore(); });
  arbre(420, 1, 1); arbre(1560, .82, -1); arbre(2560, 1.1, 1); cactus(2060);
  nappe(706, x => wav(x, 4) * .35, '#b59a61'); touffe(900, 712, 1); touffe(1830, 712, .8); touffe(2980, 712, 1.1);
  c.fillStyle = '#8b8984'; c.fillRect(0, 886, LT_, 262); c.fillStyle = '#9a9893'; c.fillRect(0, 1130, LT_, 22); c.fillStyle = '#b59a61'; c.fillRect(0, 1152, LT_, H);
  c.fillStyle = K; for (const y of [884, 1129, 1151]) c.fillRect(0, y, LT_, 3.6);
  for (let i = 0; i < 74; i++) { const z = i % 4, x = rnd(i * 7 + 1) * LT_, y = z === 0 ? 738 + rnd(i) * 126 : z === 1 ? 910 + rnd(i) * 200 : 1190 + rnd(i) * 690, l = 18 + rnd(i * 3) * (z > 1 ? 80 : 60), q = (rnd(i * 5) - .5) * 16; dep(() => { c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + l / 2, y + q * .9, x + l, y + q); c.stroke(); }); }
  for (let i = 0; i < 7; i++) touffe(200 + i * 463 + rnd(i) * 120, 1280 + rnd(i * 9) * 560, .5 + rnd(i * 4) * .35);
  return cv;
}
