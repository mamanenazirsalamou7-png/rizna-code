// L'intérieur : fauteuil, marmite, porte défoncée, sous le lit.  node src/interieur.mjs [images]
import { tourner, svg, FPS } from './studio.mjs';
import { homme, teteHomme } from './homme.mjs';
import { complice } from './souris.mjs';
import { sourisAssise, sourisDebout, sourisCourt, patte } from './souris-libre.mjs';
import { cour, mur, porte, lanterne, defs, salon, porteFace, morceaux, poussiere } from './decor.mjs';
import { p, nu, e, g } from './outils.mjs';
const im = (t) => Math.round(t * FPS), borne = (x) => Math.max(0, Math.min(1, x)), doux = (x) => { x = borne(x); return x * x * (3 - 2 * x); };
const ombre = (x, y, rx, ry, o = .45) => e(x, y, rx, ry, '#1c0f07', 0, `opacity="${o}"`);
const H_OUV = ['a', 'i', 'a', 'o', 'i', 'a'], S_OUV = ['parle', 'o', 'grimace', 'parle', 'ferme', 'cri'];

// A. La souris dans le fauteuil
function fauteuil(t) {
  const i = im(t), k = i >> 2, c = t < .2 ? t * 5 : t < .4 ? 1 : borne(1 - (t - .4) * 5);
  const o = { viande: c, bouche: t < .4 ? 'cri' : t < 1.2 ? (k % 2 ? 'mache1' : 'mache2') : S_OUV[k % 5], yeux: i % 50 < 46, angle: Math.sin(k * 1.1) * 2, sourcil: t > 1.1 ? 28 : 0, regard: 6 };
  const z = 1 + t * .02;
  return { fond: 'flou', css: `translate(-150px,-120px) scale(${1.32 * z})`, avant: svg(g(`translate(540 960) scale(${z}) translate(-540 -960)`, ombre(540, 1730, 440, 50), g('translate(-185 330) scale(.84)', sourisAssise(o)))) };
}
// B. La complice dans la marmite, couvercle sur la tête
function marmite(t) {
  const i = im(t), k = i >> 2, s = doux(t / .22), y = 560 - s * 560 + (t > .22 ? Math.sin((t - .22) * 30) * 26 * Math.exp(-(t - .22) * 9) : 0);
  const o = { bouche: t < .4 || k % 3 ? 'rire' : 'sourire', yeux: i % 46 < 42, angle: Math.sin(k * 1.2) * 3, sourcils: k % 4 < 2 ? 14 : 0 };
  const couvercle = g(`translate(${500 - t * 3} ${792 - (t < .5 ? Math.sin(t * 2 * Math.PI) * 70 : 0)}) rotate(${-9 + Math.sin(k * 1.2) * 3})`, p('M-215 20C-200 -50 -110 -84 0 -84C110 -84 200 -50 215 20Z', '#3c3f45', 7), nu('M-170 -6C-140 -44 -80 -62 -20 -66C-80 -46 -120 -24 -140 4Z', '#6c717a'), p('M-226 14H226V40H-226Z', '#2b2d32', 6), p('M-34 -84C-34 -118 34 -118 34 -84', 'none', 15), e(0, -112, 18, 14, '#b0581c', 5));
  const main = (x, a, s2) => g(`translate(${x} ${1168 + y * .3}) scale(1.05)`, patte(0, 0, 180 + a, s2));
  const avantPot = p('M150 1200C90 1330 130 1640 320 1720L760 1720C950 1640 990 1330 930 1200Z', '#2b2d32', 8) + nu('M200 1270C170 1400 210 1580 320 1670C250 1520 240 1380 262 1270Z', '#5b6068') + nu('M900 1230C950 1380 900 1600 760 1706L640 1706C820 1600 860 1400 850 1230Z', '#1c1d21')
    + p('M150 1200C130 1196 126 1160 150 1152Q540 1252 930 1152C954 1160 950 1196 930 1200Q540 1306 150 1200Z', '#3c3f45', 7) + p('M128 1290C60 1290 60 1400 124 1400M952 1290C1020 1290 1020 1400 956 1400', 'none', 24) + p('M128 1290C60 1290 60 1400 124 1400M952 1290C1020 1290 1020 1400 956 1400', 'none', 12, '#4a4e56') + p('M330 1716l-26 70M750 1716l26 70M540 1720v76', 'none', 34) + p('M330 1716l-26 70M750 1716l26 70M540 1720v76', 'none', 20, '#2b2d32');
  return { fond: 'flou', css: `translate(150px,-90px) scale(${1.34 + t * .02})`, avant: svg(ombre(540, 1800, 460, 46) + e(540, 1160, 392, 62, '#120c08', 8)
    + `<g clip-path="url(#cp)">${g(`translate(${178} ${560 + y}) scale(.75)`, complice(o))}${y < 200 ? g(`translate(20 ${y})`, couvercle) : ''}</g>` + avantPot + (s > .8 ? main(250, 8, 1) + main(830, -8, -1) : ''),
    '<clipPath id="cp"><path d="M0 0H1080V1160H932Q900 1222 540 1222Q180 1222 148 1160H0Z"/></clipPath>') };
}
// C. Dehors : il recule, lève le genou et BAM
export const T_PIED = 1.0;
function coupDePied(t) {
  const i = im(t), k = t < T_PIED - .1 ? 0 : doux((t - T_PIED + .1) / .1), leve = doux((t - .45) / .2), choc = borne(1 - (t - T_PIED) / .2) * (t >= T_PIED), s = choc * (i % 2 ? 1 : -1);
  const o = { frappe: 0, corde: false, pied: t > .45 ? k : null, bouche: t < .4 ? H_OUV[(i >> 1) % 6] : t < .9 ? 'i' : 'a', sourcils: -10, regard: 5, angle: t < .45 ? Math.sin(i) * 2 : -6 + k * 12 };
  const recul = doux((t - .1) / .3) * 70, S = 1.16, z = 1.04 + t * .03;
  const penche = -leve * 5 - k * 5;
  const corps = g(`translate(${-75 - recul + k * 62} 235) scale(${S}) rotate(${penche} 300 1290)`, homme(o));
  const eclat = choc > .2 ? g(`translate(905 1010) scale(${2.1 - choc * .6})`, p('M0 -90L22 -36L78 -66L48 -12L104 8L44 30L70 84L16 48L-4 104L-22 46L-76 76L-46 22L-104 4L-46 -18L-72 -70L-18 -40Z', '#fff3c4', 7)) : '';
  return { fond: 'cour', css: 'scale(1.08)', avant: svg(g(`translate(${560 + s * 12} ${930 + s * 14}) scale(${z}) translate(-560 -930)`, mur(), g(`translate(${choc * 26} ${s * 5}) skewY(${choc * 1.5})`, porte()), g(`rotate(${s * 16} 905 96)`, lanterne), ombre(380 - recul, 1815, 330, 26), corps, eclat), defs) };
}
// D. Dedans : la porte tremble, éclate, il entre, les souris filent
export const T_BOUM = .7;
function defonce(t) {
  const i = im(t), b = t - T_BOUM, boum = b >= 0;
  const c1 = Math.max(0, 1 - Math.abs(t - .12) / .1), choc = boum ? borne(1 - b / .5) : c1 * .5, s = choc * (i % 2 ? 1 : -1);
  let c = '';
  if (!boum) c = g(`translate(${s * 10} ${s * 4}) translate(540 860) scale(${1 + c1 * .03}) translate(-540 -860)`, porteFace(t > .12 ? .55 + t * .6 : 0));
  else {
    const m = doux((b - 1.35) / .9), ech = .68 + m * .5, pas = m > 0 && m < 1 ? Math.abs(Math.sin(b * 11)) * 16 : 0; // il avance vers nous
    const ph = { corde: false, frappe: 0, bouche: b > .75 ? H_OUV[(i >> 1) % 6] : 'i', sourcils: -10, angle: b > .7 ? Math.sin((i >> 1) * 1.3) * 3 : 0, semelle: b < .34 ? 1.5 - b : 0, souffle: Math.sin(i * .5), yeux: true };
    c = ombre(540, 1330 + m * 420, 230 + m * 130, 24) + g(`translate(${540 - 450 * ech} ${1335 + m * 420 - 1368 * ech - pas}) scale(${ech})`, homme(ph)) + poussiere(b, 540, 1000, 1.15);
    if (b < 1.1) c += morceaux(b);
    // les souris traversent le premier plan à toute vitesse
    const file = (d, f, y, ec) => { const q = (b - d) / .62; return q > 0 && q < 1 ? g(`translate(${-1250 + q * 2700} ${y}) scale(${ec})`, sourisCourt({ phase: b * 4.2 + d, foulard: f })) + poussiere(.25, -1250 + q * 2700 + 200, y + 1180 * ec, .35) : ''; };
    c += file(.5, true, 760, .78) + file(.78, false, 900, .66);
    if (b < .07) c += `<rect width="1080" height="1920" fill="#fff6dc" opacity="${.9 - b * 8}"/>`;
  }
  const z = 1.05 + (boum ? .05 * Math.exp(-b * 4) : 0);
  return { fond: 'ouvert', css: `translate(${s * 26}px,${s * 30}px) scale(${z})`, avant: svg(g(`translate(${540 + s * 26} ${960 + s * 30}) scale(${z}) translate(-540 -960)`, c)) };
}
// E. Sous le lit : les chaussures passent, puis la tête à l'envers
export const T_TETE = 2.35;
function sousLeLit(t) {
  const i = im(t), k = i >> 2, marche = t < 1.1, x = marche ? -560 + t / 1.1 * 620 : 60, vu = t > T_TETE;
  const non = t > 1.45 && t < 2.0, q = doux((t - T_TETE) / .16), reb = vu ? Math.sin((t - T_TETE) * 26) * 40 * Math.exp(-(t - T_TETE) * 6) : 0;
  const saut = vu ? -Math.abs(Math.sin(Math.min(1, (t - T_TETE) / .3) * Math.PI)) * 60 : 0, trem = Math.sin(i * 2.1) * (vu ? 5 : 2);
  const jambes = g(`translate(${x} ${-330 - (marche ? Math.abs(Math.sin(t * 11)) * 22 : 0)}) rotate(${marche ? Math.sin(t * 11) * 2.5 : 0} 540 1300) scale(1.22)`, homme({ corde: false, frappe: 0 }));
  const tete = vu ? g(`translate(${540 + 450 * 1.32} ${650 + 366 * 1.32 - (1 - q) * 720 + reb}) rotate(180) scale(1.32)`, p('M404 320V620H496V320Z', '#8a5330', 4.5), nu('M408 360Q450 420 492 360V384Q450 436 408 384Z', '#6c3d22'), teteHomme({ bouche: t < T_TETE + .9 ? H_OUV[(i >> 1) % 6] : 'sourire', sourcils: t < T_TETE + .9 ? -8 : -4, angle: Math.sin(t * 9) * 5 * Math.exp(-(t - T_TETE) * 1.5) })) : '';
  const lattes = [0, 1, 2, 3].map((j) => p(`M-20 ${70 + j * 105}H1100V${128 + j * 105}H-20Z`, '#3a2313', 5)).join('');
  const frange = (() => { let d = 'M-20 470H1100V560'; for (let j = 0; j < 28; j++) d += `L${1080 - j * 40} ${j % 2 ? 560 : 610}`; return p(d + 'Z', '#8c2f24', 6) + p('M-20 505H1100', 'none', 12, '#d9a441'); })();
  const S = .7, s1 = g(`translate(${-310 + trem} ${1060 + saut}) scale(${S})`, sourisDebout({ humeur: vu || non ? 'peur' : 'malin', bouche: non ? 'cri' : vu ? (k % 2 ? 'grimace' : 'cri') : 'ferme', regard: vu ? 10 : marche ? -10 + t * 18 : 0, sourcil: 20, geste: vu ? doux((t - T_TETE - .9) / .25) : 0, angle: trem * .6 }));
  const s2 = g(`translate(${440 - trem} ${1095 + saut * .8}) scale(.84)`, complice({ bouche: non || vu ? 'rire' : 'sourire', yeux: true, angle: -trem * .6, sourcils: vu || non ? 34 : 0 }));
  return { fond: 'casse', css: 'translate(0px,-60px) scale(1.25)', avant: svg(ombre(x + 550, 1345, 380, 30) + jambes + tete + `<rect y="-10" width="1080" height="480" fill="#1d110a"/>` + lattes + frange
    + p('M-10 470H70V1460H-10ZM1010 470H1090V1460H1010Z', '#4e2f18', 7) + `<rect y="1340" width="1080" height="600" fill="url(#noir)"/>` + s1 + s2 + `<rect width="1080" height="1920" fill="url(#coin)"/>`,
    '<linearGradient id="noir" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d110a" stop-opacity="0"/><stop offset=".35" stop-color="#1d110a" stop-opacity=".85"/></linearGradient><radialGradient id="coin" cx=".5" cy=".48" r=".72"><stop offset=".35" stop-color="#120a05" stop-opacity="0"/><stop offset="1" stop-color="#120a05" stop-opacity=".72"/></radialGradient>') };
}

const PLANS = [[fauteuil, 2.4], [marmite, 2.1], [coupDePied, 1.12], [defonce, 4], [sousLeLit, 4.2]];
const debut = PLANS.map((_, i) => PLANS.slice(0, i).reduce((s, q) => s + q[1], 0)), duree = PLANS.reduce((s, q) => s + q[1], 0);
const image = (t) => { let i = PLANS.length - 1; while (debut[i] > t + 1e-6) i--; return PLANS[i][0](t - debut[i]); };
const [, B, C, D, E] = debut;
const sons = [['plouf', B + .05], ['couic', B + .3], ['souffle', C + .7], ['fracas', C + T_PIED, .7], ['coup', D + .12], ['fracas', D + T_BOUM, 1.1],
  ...Array.from({ length: 16 }, (_, i) => ['trot', D + T_BOUM + .5 + i * .06]), ['couic', D + T_BOUM + .6], ['couic', D + T_BOUM + .95, .8], ...[1.4, 1.68, 1.96, 2.24].map((x) => ['pas', D + T_BOUM + x]),
  ...[.15, .43, .72, 1.0].map((x) => ['pas', E + x]), ['couic', E + 1.45], ['ressort', E + T_TETE], ['couic', E + T_TETE + .15]];
const seul = process.argv[2] === 'images';
await tourner({ fonds: { flou: svg(salon({ flou: 7 })), ouvert: svg(salon({ porte: false, flou: 1.2 }), defs), casse: svg(salon({ porte: false, flou: 7 }), defs), cour: svg(cour(), defs) }, image, duree, sons, sortie: seul ? null : 'rendu/test-interieur.mp4',
  photos: [[1.5, 'rendu/10-salon-souris.png'], [B + 1.2, 'rendu/11-marmite-complice.png'], [C + T_PIED + .04, 'rendu/12-coup-de-pied.png'], [D + T_BOUM + .17, 'rendu/13-porte-defoncee.png'], [D + T_BOUM + 2.4, 'rendu/14-il-entre.png'], [E + 3.6, 'rendu/15-sous-le-lit.png']] });
