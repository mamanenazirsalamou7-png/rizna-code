// Décors : la cour (dehors), le salon (dedans).
import { p, nu, e, g, hasard } from './outils.mjs';
// --- Décor : la cour le soir, floue, puis le mur et la porte en perspective à droite
export function cour() {
  const r = hasard(5), maison = (x, y, w, h, c, t, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><path d="M${x - 30} ${y}L${x + w / 2} ${y - 90}L${x + w + 30} ${y}Z" fill="${t}"/>` + f.map(([a, b]) => `<rect x="${x + a}" y="${y + b}" width="70" height="90" fill="#ffc862"/><rect x="${x + a + 32}" y="${y + b}" width="6" height="90" fill="#5a3418"/>`).join('');
  let feuilles = '';
  for (let i = 0; i < 60; i++) feuilles += e(120 + (r() - .5) * 420, 520 + (r() - .5) * 300, 40 + r() * 40, 30 + r() * 30, ['#2c3b22', '#3a4d2a', '#48602f'][i % 3]);
  return `<g filter="url(#flou)"><rect x="-60" y="-60" width="1200" height="2040" fill="url(#ciel)"/>${e(640, 300, 60, 60, '#ffe9b8')}${e(640, 300, 130, 130, '#ffdf9a', 0, 'opacity=".18"')}`
    + maison(330, 760, 380, 480, '#8a5a3a', '#4a2a22', [[50, 130], [240, 130]]) + maison(-120, 860, 360, 400, '#74492f', '#3c2320', [[210, 110]])
    + nu('M90 1260C110 1000 100 800 120 560L170 560C160 800 170 1000 200 1260Z', '#3c2a1e') + feuilles
    + `<rect x="-60" y="1230" width="1200" height="760" fill="url(#sol)"/>${e(300, 1400, 380, 30, '#5a3720', 0, 'opacity=".5"')}${e(760, 1560, 300, 24, '#5a3720', 0, 'opacity=".4"')}</g>`
    + `<rect width="1080" height="1920" fill="url(#chaud)"/>`;
}
export const defs = `<filter id="flou" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="9"/></filter>
<linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26305c"/><stop offset=".35" stop-color="#7a4a68"/><stop offset=".62" stop-color="#e0875a"/></linearGradient>
<linearGradient id="sol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a06a40"/><stop offset="1" stop-color="#5c3820"/></linearGradient>
<radialGradient id="chaud" cx=".86" cy=".2" r=".6"><stop offset="0" stop-color="#ffb347" stop-opacity=".55"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
<radialGradient id="halo"><stop offset="0" stop-color="#ffc04d" stop-opacity=".6"/><stop offset="1" stop-color="#ffc04d" stop-opacity="0"/></radialGradient>
<linearGradient id="mur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9c7350"/><stop offset="1" stop-color="#c4966a"/></linearGradient>`;
// point du mur : u 0..1 (bord lointain -> proche), v 0..1 (haut -> bas)
const M = (u, v) => { const x = 820 + u * 300, h = -90 - u * 160, b = 1640 + u * 330; return `${x.toFixed(1)} ${(h + (b - h) * v).toFixed(1)}`; };
const quad = (u1, v1, u2, v2, f, w = 5) => p(`M${M(u1, v1)}L${M(u2, v1)}L${M(u2, v2)}L${M(u1, v2)}Z`, f, w);
export const mur = () => quad(0, 0, 1, 1, 'url(#mur)', 6) + quad(0, .95, 1, 1, '#5d3c26') + p(`M${M(.04, .12)}l34 30l-10 26l26 34M${M(.03, .8)}l20 -26l-6 -30`, 'none', 3.5, '#6b4a30') + quad(.14, .2, 1.1, .975, '#5b3319', 6);
export const porte = () => quad(.2, .225, 1.1, .97, '#8d5227', 5) + [.38, .56, .74, .92].map((u) => p(`M${M(u, .225)}L${M(u, .97)}`, 'none', 4, '#5b3319')).join('')
  + quad(.2, .33, 1.1, .375, '#6f3d1b', 5) + quad(.2, .84, 1.1, .885, '#6f3d1b', 5) + [.26, .48, .7, .9].map((u) => [.352, .862].map((v) => { const [x, y] = M(u, v).split(' ').map(Number); return e(x, y, 5, 7, '#2a1a10'); }).join('')).join('')
  + (() => { const [x, y] = M(.3, .62).split(' ').map(Number); return e(x, y, 17, 24, '#c99a3d', 5) + e(x - 4, y - 7, 5, 7, '#f6dc92'); })();
export const lanterne = `${e(872, 190, 210, 210, 'url(#halo)')}${p('M905 96C880 88 870 100 870 124', 'none', 8, '#2a1a10')}${p('M846 130L896 130L904 222L838 222Z', '#ffcf66', 6)}${p('M842 130Q870 104 900 130ZM834 222h74v12h-74ZM870 130V222', '#2a1a10', 5)}${nu('M871 210C852 190 866 174 871 158C878 176 890 190 871 210Z', '#ff8a2a')}`;


// --- Le salon. Porte de face : x 290-790, y 385-1330
export const PORTE = { x: 290, y: 385, l: 500, h: 945, n: 6 };
const planche = (x, y, l, h, i) => p(`M${x} ${y}h${l}v${h}h${-l}Z`, i % 2 ? '#87501f' : '#8f5626', 5) + p(`M${x + 18} ${y + 40}q8 ${h * .2} 0 ${h * .4}M${x + l - 22} ${y + h * .5}q-8 ${h * .15} 0 ${h * .32}`, 'none', 3, '#6b3c17');
export function porteFace(fissure = 0) {
  const { x, y, l, h, n } = PORTE, w = l / n; let c = '';
  for (let i = 0; i < n; i++) c += planche(x + i * w, y, w, h, i);
  for (const v of [90, 760]) c += p(`M${x} ${y + v}h${l}v70h${-l}Z`, '#6f3d1b', 5) + [0, 1, 2, 3, 4, 5].map((i) => e(x + (i + .5) * w, y + v + 35, 7, 7, '#2a1a10')).join('');
  c += e(x + 52, y + 490, 20, 26, '#c99a3d', 5) + e(x + 46, y + 482, 6, 8, '#f6dc92');
  if (fissure > 0) c += p('M540 860L500 800L520 740L470 660M540 860L610 820L640 850L720 790M540 860L560 940L520 1000L550 1080M540 860L460 890L430 960', 'none', 9 * fissure, '#1c0f07') + p('M540 860L500 800L520 740M540 860L610 820L640 850M540 860L560 940', 'none', 3 * fissure, '#ffc98a');
  return c;
}
export function morceaux(t) { // la porte éclate vers nous, t en secondes depuis le choc
  const { x, y, l, h, n } = PORTE, w = l / n, r = hasard(21); let c = '';
  for (let i = 0; i < n; i++) for (const k of [0, 1]) {
    const hh = h / 2, mx = x + (i + .5) * w, my = y + (k + .5) * hh, vx = (mx - 540) * (3.2 + r() * 2) + (r() - .5) * 300, vy = (my - 860) * 1.9 - 420 - r() * 380, a = (r() - .5) * 900;
    const s = 1 + t * (1.2 + r() * 1.4);
    const d = k ? `M${-w / 2} ${-hh / 2 + 20}l${w * .25} -40l${w * .2} 34l${w * .25} -44l${w * .3} 40V${hh / 2}H${-w / 2}Z` : `M${-w / 2} ${-hh / 2}H${w / 2}V${hh / 2 - 20}l${-w * .3} 38l${-w * .2} -36l${-w * .25} 46l${-w * .25} -40Z`;
    c += g(`translate(${mx + vx * t} ${my + vy * t + 1500 * t * t}) rotate(${a * t}) scale(${s})`, p(d, i % 2 ? '#87501f' : '#8f5626', 5), p(`M-14 ${-hh * .3}q8 ${hh * .2} 0 ${hh * .5}`, 'none', 3, '#6b3c17'), p(`M${-w / 2} ${k ? 110 : -110}h${w}v46h${-w}Z`, '#6f3d1b', 4));
  }
  for (let i = 0; i < 34; i++) { const a = r() * 6.28, v = 500 + r() * 1500; c += g(`translate(${540 + Math.cos(a) * v * t} ${860 + Math.sin(a) * v * t + 900 * t * t}) rotate(${r() * 360 + t * 700})`, p(`M-20 -4L${16 + r() * 30} -7L24 6L-14 8Z`, '#b9793c', 3)); }
  return c;
}
export function poussiere(t, x = 540, y = 1050, k = 1) {
  const r = hasard(8); let c = '';
  for (let i = 0; i < 22; i++) { const a = r() * 6.28, v = (160 + r() * 420) * k, q = 1 - Math.exp(-t * 3.4), R = (70 + r() * 90) * k * (.5 + q * 1.1), o = Math.max(0, .92 - t * (.55 + r() * .35)); if (o > 0) c += e(x + Math.cos(a) * v * q, y + Math.sin(a) * v * .75 * q - 60 * t, R, R * .85, ['#d9bd95', '#c9a77c', '#e6cfae'][i % 3], 0, `opacity="${o.toFixed(2)}"`); }
  return c;
}
const pot = (x, y, s, c) => g(`translate(${x} ${y}) scale(${s})`, p('M-34 0C-64 -30 -60 -74 -26 -86L-28 -104L28 -104L26 -86C60 -74 64 -30 34 0Z', c, 5), p('M-54 -50Q0 -36 54 -50', 'none', 4, '#3a2415'));
export function salon({ porte = true, flou = 0 } = {}) {
  const plante = (x, y) => p(`M${x - 34} ${y}h68l-10 50h-48Z`, '#9a5a30', 5) + [-70, -42, -14, 16, 44, 72].map((d, i) => p(`M${x + d * .3} ${y}C${x + d * .5} ${y - 60} ${x + d} ${y - 50} ${x + d * 1.3} ${y + 30 + (i % 2) * 70}C${x + d * .9} ${y + 20} ${x + d * .7} ${y - 10} ${x + d * .3} ${y}Z`, ['#4f7a34', '#3f6529'][i % 2], 4)).join('');
  const taches = (() => { const r = hasard(31); let c = ''; for (let i = 0; i < 26; i++) c += e(r() * 1080, r() * 1300, 40 + r() * 90, 16 + r() * 40, r() > .5 ? '#a87e52' : '#7c5835', 0, 'opacity=".22"'); return c; })();
  return `<defs><linearGradient id="sm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b4a2e"/><stop offset=".6" stop-color="#9a7046"/></linearGradient><linearGradient id="ss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4c28"/><stop offset="1" stop-color="#a56c3a"/></linearGradient><radialGradient id="sl"><stop offset="0" stop-color="#ffbe55" stop-opacity=".75"/><stop offset="1" stop-color="#ffbe55" stop-opacity="0"/></radialGradient><filter id="sf" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="${flou}"/></filter><clipPath id="trou"><path d="M290 385h500v945h-500Z"/></clipPath></defs>
  <g ${flou ? 'filter="url(#sf)"' : ''}><rect x="-50" y="-50" width="1180" height="1400" fill="url(#sm)"/>${taches}
  <rect x="-50" y="1325" width="1180" height="660" fill="url(#ss)"/>${p('M-50 1262H1130V1330H-50Z', '#4e3019', 5)}${[1400, 1490, 1610, 1760].map((y) => p(`M-50 ${y}H1130`, 'none', 4, '#6d421f')).join('')}
  ${e(540, 1600, 500, 130, '#8c2f24', 6)}${e(540, 1600, 410, 98, '#d9a441', 5)}${e(540, 1600, 330, 74, '#8c2f24', 5)}
  ${p('M246 1332V341H834V1332H790V385H290V1332Z', '#553016', 6)}
  ${porte ? porteFace() : `<g clip-path="url(#trou)">${g('translate(215 250) scale(.6 .68)', cour())}</g>${p('M290 385h500v945h-500Z', 'none', 6)}`}
  ${p('M-20 560h236v26H-20Z', '#5b3619', 5)}${pot(40, 560, .9, '#b5652e')}${pot(140, 560, 1.05, '#d09a38')}${p('M-20 800h210v24H-20Z', '#5b3619', 5)}${pot(50, 800, .8, '#6d7a82')}${pot(132, 800, .7, '#b5652e')}${plante(120, 200)}
  ${p('M870 900V640C870 560 920 520 975 520C1030 520 1080 560 1080 640V900Z', '#553016', 6)}${p('M892 880V645C892 580 930 542 975 542C1020 542 1060 580 1060 645V880Z', '#2c4470', 5)}${e(1010, 620, 24, 24, '#fff0c0')}${p('M975 542V880M892 720H1060', 'none', 8, '#553016')}${p('M850 896h260v26H850Z', '#6f421f', 5)}
  ${[[930, 330, 62], [1030, 400, 44]].map(([x, y, R]) => e(x, y, R, R, '#b07a3c', 5) + e(x, y, R * .66, R * .66, '#c99352', 4) + e(x, y, R * .3, R * .3, '#8a5526', 3)).join('')}
  ${e(215, 330, 330, 330, 'url(#sl)')}${g('translate(-670 190)', lanterne)}</g>`;
}
