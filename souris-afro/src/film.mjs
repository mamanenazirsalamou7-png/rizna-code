// Le film : « Le propriétaire ».   node src/film.mjs [images]
// Les bouches et la durée des plans suivent les fichiers voix/NN-qui.wav : remplacer une voix suffit, puis relancer.
import { readdirSync } from 'fs';
import { tourner, lireWav, svg, FPS } from './studio.mjs';
import { dehors, fauteuil, marmite, coupDePied, defonce, sousLeLit, T_PIED, T_BOUM } from './scenes.mjs';
import { cour, salon, defs } from './decor.mjs';

const dossier = new URL('../voix/', import.meta.url).pathname;
const V = {}; for (const f of readdirSync(dossier).filter((f) => f.endsWith('.wav'))) { const x = lireWav(dossier + f); V[+f.slice(0, 2)] = { x, d: x.length / 44100, qui: f.slice(3, -4) }; }
const d = (n) => V[n].d, plans = [], voix = [], sons = [], plages = [];
let T = 0;
// dire : [[numéro, début dans le plan]]
const plan = (f, duree, dire = [], b = {}, bruits = []) => { for (const [n, t] of dire) voix.push({ ...V[n], t: T + t }); for (const [s, t, v] of bruits) sons.push([s, T + t, v]); plans.push({ f, t0: T, duree, b }); T += duree; return T - duree; };
const coups = (l) => l.map((t) => ['coup', t]);

// 1. Il frappe
let c = [.3, .52, .74], p0 = 1.0; const c2 = [p0 + d(1) + .15, p0 + d(1) + .35];
plan(dehors, p0 + d(1) + .6, [[1, p0]], { coups: [...c, ...c2] }, coups([...c, ...c2]));
// 2. « Il n'y a personne »
plan(fauteuil, 1.1 + d(2) + .35, [[2, 1.1]], { croque: true, dit: [1.1, 1.1 + d(2)] });
// 3. « Qui parle, alors ? »
plan(dehors, .55 + d(3) + .3, [[3, .55]], { pres: true, ecoute: true, dit: [.55, 9] });
// 4. Le répondeur
plan(fauteuil, .25 + d(4) + 1.05, [[4, .25]], { dit: [.25, .25 + d(4)], bip: [.25 + d(4) + .15, .25 + d(4) + .75] }, [['bip', .25 + d(4) + .15]]);
// 5. Quatre mois de loyer
c = [.2, .38, .56, .74, .92]; plan(dehors, 1.1 + d(5) + .25, [[5, 1.1]], { pres: true, coups: c }, coups(c));
// 6. La marmite
const tm = plan(marmite, .6 + d(6) + .35, [[6, .6]], {}, [['plouf', .05], ['couic', .25, .7]]);
plages.push([plans[1].t0, T]);
// 7-8. Coup de pied, la porte explose, il cherche
plan(coupDePied, 1.12, [], {}, [['souffle', .7], ['fracas', T_PIED, .7]]);
const a = T_BOUM + 2.35, tb = plan(defonce, a + d(7) + .4, [[7, a]], {}, [['coup', .12], ['fracas', T_BOUM, 1.1], ...Array.from({ length: 16 }, (_, i) => ['trot', T_BOUM + .5 + i * .06]), ['couic', T_BOUM + .6], ['couic', T_BOUM + .95, .8], ...[1.4, 1.68, 1.96, 2.2].map((x) => ['pas', T_BOUM + x])]);
// 9. Sous le lit : chaque réplique s'enchaîne sur la précédente
const b = {}; let t = 1.4; const suite = (nom, n, apres) => { b[nom] = [t, t + d(n)]; t += d(n) + apres; return [n, b[nom][0]]; };
const dire = [suite('non', 8, .75)]; b.tete = t; t += .35;
dire.push(suite('ordre', 9, .3), suite('refus', 10, .25), suite('pourquoi', 11, .25), suite('tuer', 12, .35), suite('gentil', 13, .75), suite('sandale', 14, 1.1), suite('morceau', 15, .8), suite('viande', 16, .12));
b.viande[1] = t; // la sandale tombe ici
const tl = plan(sousLeLit, t, dire, b, [...[.15, .43, .72, 1.0].map((x) => ['pas', x]), ['ressort', b.tete], ['couic', b.tete + .12], ['couic', b.tuer[1]], ['couic', b.gentil[1] + .1], ['souffle', b.sandale[1] + .22, 1.5], ['souffle', b.viande[0] + .1, 1.5], ['couic', b.viande[0] + .35]]);
plages.push([tl + b.refus[0], tl + b.viande[0]]);
// 10. PAF, noir
plan(() => ({ fond: '', css: '', avant: svg('<rect width="1080" height="1920" fill="#000"/>') }), .8, [], {}, [['paf', 0], ['couic', .18]]);

// Bouches : ouverture selon le volume, forme selon le timbre (passages par zéro), tenues 2 images
const FORME = { homme: { petit: 'i', a: 'a', i: 'i', o: 'o' }, souris: { petit: 'parle', a: 'cri', i: 'grimace', o: 'o' }, complice: { petit: 'rire', a: 'rire', i: 'rire', o: 'rire' } };
function bouches(t) {
  const q = Math.floor(t * FPS / 2) * 2 / FPS, r = {};
  for (const { x, d, qui, t: t0 } of voix) if (t >= t0 && t < t0 + d) {
    const o = Math.floor((q - t0 + .02) * 44100), n = 2600; let e = 0, z = 0;
    for (let i = Math.max(1, o); i < o + n && i < x.length; i++) { e += x[i] * x[i]; if (x[i] * x[i - 1] < 0) z++; }
    e = Math.sqrt(e / n); z = z / n * 22050; const f = FORME[qui], h = qui === 'homme' ? 1 : 1.25;
    r[qui] = e < .035 ? 'ferme' : e < .09 ? f.petit : z > 1500 * h ? f.i : z < 620 * h ? f.o : f.a;
  }
  return r;
}
const image = (t) => { let p = plans[0]; for (const q of plans) if (q.t0 <= t + 1e-6) p = q; return p.f(t - p.t0, bouches(t), p.b); };
console.log('durée', T.toFixed(2), plans.map((p) => p.t0.toFixed(2)).join(' '));
await tourner({ fonds: { flou: svg(salon({ flou: 7 })), ouvert: svg(salon({ porte: false, flou: 1.2 }), defs), casse: svg(salon({ porte: false, flou: 7 }), defs), cour: svg(cour(), defs) },
  image, duree: T, sons, plages, voix: voix.map((v) => [v.x, v.t, 1.05]), sortie: process.argv[2] === 'images' ? null : 'rendu/film-le-proprietaire.mp4' });
