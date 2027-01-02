// Tous les plans du film. t = temps dans le plan (s), v = bouches qui parlent, b = repères des répliques.
import { svg, FPS } from './studio.mjs';
import { homme, teteHomme } from './homme.mjs';
import { complice } from './souris.mjs';
import { sourisAssise, sourisDebout, sourisCourt, patte } from './souris-libre.mjs';
import { mur, porte, lanterne, defs, porteFace, morceaux, poussiere } from './decor.mjs';
import { p, nu, e, g } from './outils.mjs';
const im = (t) => Math.round(t * FPS), borne = (x) => Math.max(0, Math.min(1, x)), doux = (x) => { x = borne(x); return x * x * (3 - 2 * x); };
const ombre = (x, y, rx, ry, o = .45) => e(x, y, rx, ry, '#1c0f07', 0, `opacity="${o}"`);
const avant = (t, [a, d]) => t < a, dans = (t, [a, d]) => t >= a && t < d;

// A. La souris dans le fauteuil
export function fauteuil(t, v, b) {
  const i = im(t), k = i >> 2, c = !b.croque ? 0 : t < .2 ? t * 5 : t < .4 ? 1 : borne(1 - (t - .4) * 5);
  const o = { viande: c, bouche: v.souris || (b.bip && dans(t, b.bip) ? 'o' : b.croque && t < .4 ? 'cri' : avant(t, b.dit) && b.croque ? (k % 2 ? 'mache1' : 'mache2') : 'malin'), yeux: i % 50 < 46, angle: Math.sin(k * 1.1) * 2, sourcil: avant(t, b.dit) ? 0 : 28, regard: 6 };
  const z = (b.croque ? 1 : 1.16) + t * .02;
  return { fond: 'flou', css: `translate(-150px,-120px) scale(${1.32 * z})`, avant: svg(g(`translate(540 960) scale(${z}) translate(-540 -960)`, ombre(540, 1730, 440, 50), g('translate(-185 330) scale(.84)', sourisAssise(o)))) };
}
// B. La complice dans la marmite, couvercle sur la tête
export function marmite(t, v) {
  const i = im(t), k = i >> 2, s = doux(t / .22), y = 560 - s * 560 + (t > .22 ? Math.sin((t - .22) * 30) * 26 * Math.exp(-(t - .22) * 9) : 0);
  const o = { bouche: v.complice ? (v.complice === 'ferme' ? 'sourire' : 'rire') : 'sourire', yeux: i % 46 < 42, angle: Math.sin(k * 1.2) * 3, sourcils: k % 4 < 2 ? 14 : 0 };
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
export function coupDePied(t) {
  const i = im(t), k = t < T_PIED - .1 ? 0 : doux((t - T_PIED + .1) / .1), leve = doux((t - .45) / .2), choc = borne(1 - (t - T_PIED) / .2) * (t >= T_PIED), s = choc * (i % 2 ? 1 : -1);
  const o = { frappe: 0, corde: false, pied: t > .45 ? k : null, bouche: t < .9 ? 'i' : 'a', sourcils: -10, regard: 5, angle: t < .45 ? Math.sin(i) * 2 : -6 + k * 12 };
  const recul = doux((t - .1) / .3) * 70, S = 1.16, z = 1.04 + t * .03;
  const penche = -leve * 5 - k * 5;
  const corps = g(`translate(${-75 - recul + k * 62} 235) scale(${S}) rotate(${penche} 300 1290)`, homme(o));
  const eclat = choc > .2 ? g(`translate(905 1010) scale(${2.1 - choc * .6})`, p('M0 -90L22 -36L78 -66L48 -12L104 8L44 30L70 84L16 48L-4 104L-22 46L-76 76L-46 22L-104 4L-46 -18L-72 -70L-18 -40Z', '#fff3c4', 7)) : '';
  return { fond: 'cour', css: 'scale(1.08)', avant: svg(g(`translate(${560 + s * 12} ${930 + s * 14}) scale(${z}) translate(-560 -930)`, mur(), g(`translate(${choc * 26} ${s * 5}) skewY(${choc * 1.5})`, porte()), g(`rotate(${s * 16} 905 96)`, lanterne), ombre(380 - recul, 1815, 330, 26), corps, eclat), defs) };
}
// D. Dedans : la porte tremble, éclate, il entre, les souris filent
export const T_BOUM = .7;
export function defonce(t, v) {
  const i = im(t), b = t - T_BOUM, boum = b >= 0;
  const c1 = Math.max(0, 1 - Math.abs(t - .12) / .1), choc = boum ? borne(1 - b / .5) : c1 * .5, s = choc * (i % 2 ? 1 : -1);
  let c = '';
  if (!boum) c = g(`translate(${s * 10} ${s * 4}) translate(540 860) scale(${1 + c1 * .03}) translate(-540 -860)`, porteFace(t > .12 ? .55 + t * .6 : 0));
  else {
    const m = doux((b - 1.35) / .9), ech = .68 + m * .5, pas = m > 0 && m < 1 ? Math.abs(Math.sin(b * 11)) * 16 : 0; // il avance vers nous
    const ph = { corde: false, frappe: 0, bouche: v.homme || (b < 1.2 ? 'i' : 'ferme'), sourcils: b > 2.2 ? -2 : -10, regard: b > 1.5 ? Math.sin((b - 1.5) * 3.2) * 9 : 0, angle: b > 1.5 ? Math.sin((b - 1.5) * 3.2) * -5 : 0, semelle: b < .34 ? 1.5 - b : 0, souffle: Math.sin(i * .5), yeux: true };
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
// E. Sous le lit. Dessin commun aux deux moments (cachette, puis discussion)
const LATTES = [0, 1, 2, 3].map((j) => p(`M-20 ${70 + j * 105}H1100V${128 + j * 105}H-20Z`, '#3a2313', 5)).join('');
const FRANGE = (() => { let d = 'M-20 470H1100V560'; for (let j = 0; j < 28; j++) d += `L${1080 - j * 40} ${j % 2 ? 560 : 610}`; return p(d + 'Z', '#8c2f24', 6) + p('M-20 505H1100', 'none', 12, '#d9a441'); })();
const sandale = (y, a) => g(`translate(838 ${y}) rotate(${a} 0 -500)`, // avant-bras qui pend du lit + sandale
  p('M-44 -600C-50 -300 -40 -120 -32 0H34C44 -120 54 -300 50 -600Z', '#8a5330', 5), nu('M20 -600C24 -300 16 -120 8 -4H32C42 -120 50 -300 47 -600Z', '#6c3d22'),
  p('M-46 30C-66 110 -74 190 -58 260C-46 306 46 306 58 260C74 190 62 110 46 30Z', '#1f6fb0', 6), p('M-34 50C-50 120 -56 190 -44 246C-34 280 34 280 44 246C56 190 48 120 34 50Z', '#57a7e0', 4), p('M0 226C-10 180 -40 150 -52 130M0 226C10 180 40 150 52 130', 'none', 17), p('M0 226C-10 180 -40 150 -52 130M0 226C10 180 40 150 52 130', 'none', 9, '#f2c14e'),
  p('M-46 -14C-62 10 -62 54 -42 74C-20 90 26 90 46 74C64 52 60 8 44 -14Z', '#8a5330', 5), p('M-20 82C-26 62 -24 46 -18 34M4 86C0 66 2 48 6 36M28 82C26 64 28 48 32 36', 'none', 3.6));
const goutte = (x, y, q) => q > 0 && q < 1 ? p(`M${x} ${y + q * 90}q-16 26 0 36q16 -10 0 -36Z`, '#9fd8f5', 4) : '';
function dessousLit({ x = 60, dy = 0, rot = 0, tete = null, teteY = 0, bras = '', s1, s2, trem = 0, saut = 0, serre = 0, plus = '', cam = [540, 960, 1] }) {
  const jambes = g(`translate(${x} ${-330 - dy}) rotate(${rot} 540 1300) scale(1.22)`, homme({ corde: false, frappe: 0 }));
  const t = tete ? g(`translate(${540 + 450 * 1.32} ${650 + 366 * 1.32 + teteY}) rotate(180) scale(1.32)`, p('M404 320V620H496V320Z', '#8a5330', 4.5), nu('M408 360Q450 420 492 360V384Q450 436 408 384Z', '#6c3d22'), teteHomme(tete)) : '';
  const [cx, cy, z] = cam;
  return { fond: 'casse', css: `translate(${(540 - cx) * z}px,${(900 - cy) * z}px) scale(${1.25 * z})`, avant: svg(g(`translate(540 960) scale(${z}) translate(${-cx} ${-cy})`, ombre(x + 550, 1345, 380, 30), jambes, t, bras, `<rect x="-60" y="-60" width="1200" height="530" fill="#1d110a"/>`, LATTES, FRANGE,
    p('M-10 470H70V1460H-10ZM1010 470H1090V1460H1010Z', '#4e2f18', 7), `<rect x="-60" y="1340" width="1200" height="640" fill="url(#noir)"/>`,
    g(`translate(${-310 + trem + serre} ${1060 + saut}) scale(.7)`, sourisDebout(s1)), g(`translate(${440 - trem - serre} ${1095 + saut * .8}) scale(.84)`, complice(s2)), plus) + `<rect width="1080" height="1920" fill="url(#coin)"/>`,
    '<linearGradient id="noir" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d110a" stop-opacity="0"/><stop offset=".35" stop-color="#1d110a" stop-opacity=".85"/></linearGradient><radialGradient id="coin" cx=".5" cy=".48" r=".72"><stop offset=".35" stop-color="#120a05" stop-opacity="0"/><stop offset="1" stop-color="#120a05" stop-opacity=".72"/></radialGradient>') };
}
// Qui parle est à l'image : [centre x, centre y, zoom], avec une lente avancée dans chaque plan
function cadre(t, b, d1) {
  const large = (t0) => [540, 940, 1.03 + (t - t0) * .012], lui = (t0, z = 1.5) => [540, 850, z + (t - t0) * .05], elle = (x) => (t0) => [x, 1275, 1.5 + (t - t0) * .03], elles = (t0) => [540, 1105, 1.19 + (t - t0) * .03];
  const coupes = [[0, large], [b.ordre[0] + .45, lui], [b.refus[0] - .08, elle(385)], [b.pourquoi[0] - .08, lui], [b.tuer[0] - .08, elles], [b.gentil[0] - .1, large], [b.sandale[0] - .1, elle(715)], [d1 - .1, large], [b.morceau[0] - .1, elle(400)], [b.morceau[1] + .2, (q) => lui(q, 1.75)], [b.viande[0], large]];
  let c = coupes[0]; for (const q of coupes) if (t >= q[0]) c = q;
  return c[1](c[0]);
}
// b : non, tete, ordre, refus, pourquoi, tuer, gentil, sandale, morceau, viande (secondes dans le plan)
export function sousLeLit(t, v, b) {
  const i = im(t), k = i >> 2, marche = t < 1.1, d = t - b.tete, vu = d >= 0, fin = b.viande[1];
  const tuer = dans(t, b.tuer), refus = dans(t, b.refus), non = dans(t, b.non), gentil = dans(t, b.gentil), question = dans(t, b.sandale), offre = t >= b.morceau[0];
  const d0 = b.gentil[0] + (b.gentil[1] - b.gentil[0]) * .35, d1 = b.sandale[1] + .25, d2 = b.viande[0] + .1; // sandale : descend, se cache, revient
  const sY = 20 + 690 * (doux((t - d0) / .8) - doux((t - d1) / .14) + doux((t - d2) / .16)), leve = t > fin - .12 ? doux((t - fin + .12) / .12) : 0;
  const voit = (t > b.gentil[1] && t < d1) || t > d2, peur = non || tuer || voit || (vu && t < b.refus[0]);
  const trem = Math.sin(i * 2.1) * (tuer || t > d2 ? 9 : vu ? 3 : 2), secoue = refus ? Math.sin((t - b.refus[0]) * 15) * 8 : 0;
  const humeurH = dans(t, b.pourquoi) ? 10 : gentil || (t > b.gentil[1] && t < b.viande[0]) ? 6 : t >= b.viande[0] ? -11 : -8;
  const doucereux = t > b.gentil[0] && t < b.morceau[1] + .3;
  const tete = vu ? { sourcils: humeurH, bouche: v.homme && v.homme !== 'ferme' ? v.homme : doucereux && !gentil ? 'sourire' : v.homme || 'ferme', yeux: !(i % 54 > 50 && !dans(t, b.viande)),
    regard: t > d1 && t < d1 + .35 ? -7 : offre && t < b.viande[0] ? 6 : 2, angle: d < .9 ? Math.sin(t * 9) * 5 * Math.exp(-d * 1.5) : gentil ? Math.sin(t * 5) * 7 : dans(t, b.pourquoi) ? 9 : t >= b.viande[0] ? Math.sin(i) * 3 : Math.sin(t * 2) * 1.5 } : null;
  const s1 = { humeur: peur ? 'peur' : 'malin', bouche: v.souris || (t > d2 + .15 ? 'cri' : voit || tuer ? 'grimace' : 'ferme'), regard: voit ? 14 : marche ? -10 + t * 18 : offre ? 8 : 4, sourcil: 24, angle: refus ? secoue : trem * .5, yeux: i % 48 < 45,
    geste: refus || tuer ? (Math.sin(k * 1.7) + 1) / 2 : offre ? doux((t - b.morceau[0]) / .25) : 0 };
  const s2 = { bouche: v.complice || v.souris && (tuer || non) ? ((v.complice || v.souris) === 'ferme' ? 'sourire' : 'rire') : t > d2 + .15 ? 'rire' : 'sourire', angle: question ? Math.sin(k * 1.3) * 4 : refus ? secoue * .6 : -trem * .5, sourcils: peur ? 36 : question ? (k % 4 < 2 ? 30 : 8) : 8, yeux: i % 62 < 58 };
  const saute = vu && d < .3 ? -Math.sin(d / .3 * Math.PI) * 60 : tuer ? -Math.abs(Math.sin((t - b.tuer[0]) * 9)) * 16 : 0;
  const pas = marche ? Math.abs(Math.sin(t * 11)) : 0;
  return dessousLit({ x: marche ? -560 + t / 1.1 * 620 : 60, dy: pas * 22, rot: marche ? Math.sin(t * 11) * 2.5 : 0, tete, teteY: vu ? -(1 - doux(d / .16)) * 720 + Math.sin(d * 26) * 40 * Math.exp(-d * 6) + Math.sin(d * 2.4) * 8 : 0,
    bras: sY > 30 ? sandale(sY - leve * 120, Math.sin(t * 4) * 2.5 + leve * 26) : '', s1, s2, trem, saut: saute, serre: doux((t - b.tuer[0]) / .25) * 26 * (1 - doux((t - b.morceau[0]) / .3)),
    plus: peur && vu ? goutte(190, 1180, (t * 1.3) % 1) + goutte(1000, 1290, (t * 1.3 + .5) % 1) : '', cam: cadre(t, b, d1) });
}

// Dehors, il frappe. b.coups : instants des coups ; b.pres : plan rapproché ; b.ecoute
export function dehors(t, v, b) {
  const i = im(t); let k = 0, choc = 0;
  for (const c of b.coups || []) { const d = t - c; if (d >= -.1 && d < 0) k = Math.max(k, 1 + d / .1); else if (d >= 0 && d < .13) { k = Math.max(k, Math.min(1, 1 - (d - .05) / .08)); choc = Math.max(choc, 1 - d / .13); } }
  const o = { frappe: k, souffle: Math.sin(i * .4), yeux: !(i % 60 > 56), regard: b.ecoute ? 8 : 4, bouche: v.homme || 'ferme', sourcils: b.ecoute ? (t > b.dit[0] ? 11 : 4) : v.homme ? -9 : -4, angle: b.ecoute ? 7 + Math.sin(t * 3) * 2 : v.homme ? Math.sin((i >> 1) * 1.3) * 2.6 : choc * 2 };
  const sec = choc * (i % 2 ? 1 : -1);
  const pres = b.pres, z = pres ? 1.45 + t * .03 : 1 + t * .02; // léger zoom avant
  const cx = pres ? 640 : 600, cy = pres ? 640 : 900, px = pres ? 592 : 570, py = pres ? 830 : 920;
  const S = 1.16, X = -105, Y = 235, ix = X + 890 * S, iy = Y + 372 * S; // point d'impact
  const eclat = choc > .25 ? g(`translate(${ix} ${iy}) scale(${1.5 - choc * .5})`, ...[-150, -110, -70, -30, 10, 50, 100, 150].map((a) => { const c = Math.cos(a / 57.3), s = Math.sin(a / 57.3); return p(`M${c * 46} ${s * 46}L${c * 88} ${s * 88}`, 'none', 13) + p(`M${c * 46} ${s * 46}L${c * 88} ${s * 88}`, 'none', 7, '#fff3c4'); })) : '';
  const cam = `translate(${px + sec * 5} ${py + sec * 7}) scale(${z}) translate(${-cx} ${-cy})`;
  return { fond: 'cour', css: `translate(${(px - cx) * .5}px,${(py - cy) * .5}px) scale(${1.05 + (z - 1) * .6})`,
    avant: svg(g(cam, mur(), g(`translate(${choc * 7} ${sec * 3})`, porte()), g(`rotate(${sec * 7} 905 96)`, lanterne), e(430, 1815, 330, 26, '#2a170c', 0, 'opacity=".45"'), g(`translate(${X} ${Y}) scale(${S})`, homme(o)), eclat), defs) };
}

