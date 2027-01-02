// Le héros : même tenue et même attitude que le modèle, mais beau gosse, coupe afro.
// Repère 900 x 1400, axe du corps x = 450.
import { p, nu, e, g, tube, hasard, N } from './outils.mjs';

const PEAU = '#8a5330', OMBRE = '#6c3d22', LUM = '#a4683f';
const LEVRE = '#7a3c2d', LEVRE2 = '#a05a47', CHEV = '#241915', BOUCLE = '#49352b';
const DEB = '#6a6040', DEB2 = '#565033', PANT = '#1d1d20', PANT2 = '#2d2d32', CORDE = '#f6c489';

function afro() {
  const r = hasard(77), n = 30, cx = 450, cy = 172, pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, k = 1 + (r() - .5) * .045;
    pts.push([cx + Math.cos(a) * 142 * k, cy + Math.sin(a) * 130 * k]);
  }
  let d = `M${pts[0]}`;
  for (let i = 1; i <= n; i++) d += `A17 17 0 0 1 ${pts[i % n]}`;
  let b = '';
  for (let i = 0; i < 190; i++) { // spirale de Fibonacci : boucles bien réparties
    const a = i * 2.39996 + r() * .3, q = Math.sqrt((i + .5) / 190) * .93;
    const x = cx + Math.cos(a) * 138 * q, y = cy + Math.sin(a) * 126 * q, s = 4 + r() * 2.5;
    b += `<path d="M${x - s} ${y}a${s} ${s} 0 1 1 ${s * 1.6} ${s * .7}" fill="none" stroke="${BOUCLE}" stroke-width="2.4" stroke-linecap="round" transform="rotate(${r() * 360} ${x} ${y})"/>`;
  }
  return p(d + 'Z', CHEV, 5) + b;
}
const AFRO = afro();

const BOUCHES = {
  ferme: () => nu('M427 318Q440 310 450 314Q460 310 473 318Q461 321 450 320Q439 321 427 318Z', LEVRE)
    + nu('M430 319Q450 322 470 319Q463 333 450 333Q437 333 430 319Z', LEVRE2) + p('M426 318Q440 320 450 319Q460 320 474 317', 'none', 2.6),
  sourire: () => nu('M420 312Q438 308 450 312Q462 308 480 309Q472 337 450 338Q428 337 420 312Z', LEVRE2)
    + p('M424 314Q450 319 476 312Q468 331 450 331Q431 331 424 314Z', '#fffaf0', 2.4) + p('M418 310l4 4M482 307l-5 4', 'none', 2.6),
  a: () => p('M428 313Q440 305 450 309Q460 305 472 313Q474 343 450 345Q426 343 428 313Z', LEVRE2, 2.4)
    + p('M434 315Q450 311 466 315Q466 337 450 338Q434 337 434 315Z', '#3a0f0c', 2) + nu('M436 315Q450 312 464 315L463 321Q450 323 437 321Z', '#fffaf0') + e(450, 333, 9, 4, '#c4564a'),
  i: () => p('M424 314Q440 306 450 310Q460 306 476 314Q470 334 450 334Q430 334 424 314Z', LEVRE2, 2.4)
    + p('M430 315Q450 312 470 315Q465 328 450 328Q435 328 430 315Z', '#fffaf0', 2) + p('M432 321Q450 323 468 321', 'none', 1.6),
  o: () => p('M438 313Q450 305 462 313Q467 337 450 338Q433 337 438 313Z', LEVRE2, 2.4) + e(450, 322, 7, 9, '#3a0f0c', 2),
};

function oeil(s, ouvert, regard) {
  if (!ouvert) return g(`translate(${s < 0 ? 419 : 481} 258) scale(${s} 1)`, p('M-19 2Q0 11 20 -2', 'none', 4.5));
  return g(`translate(${s < 0 ? 419 : 481} 256) scale(${s} 1)`,
    nu('M-18 3Q-6 -12 8 -10Q16 -9 21 -4Q13 9 0 9Q-11 9 -18 3Z', '#fbf6ee'),
    e(1 + regard * s, -1, 8.6, 9, '#4a2412'), e(1 + regard * s, -1, 4.4, 4.8, N), e(4 * s + 1 + regard * s, -5, 2.6, 2.6, '#fff'),
    nu('M-19 4Q-6 -14 8 -12Q17 -11 25 -8Q20 -4 21 -3Q14 -8 7 -7.5Q-6 -8 -19 4Z', N),
    p('M-10 8Q4 13 17 2', 'none', 1.8), p('M-10 -15Q3 -20 17 -15', 'none', 1.6, OMBRE));
}

export function teteHomme({ bouche = 'ferme', yeux = true, regard = 0, sourcils = 0, angle = 0 } = {}) {
  const oreille = (s) => g(`translate(450 0) scale(${s} 1)`,
    p('M63 240C76 226 88 236 85 256C83 276 76 290 64 288Z', PEAU, 4), p('M70 250C78 244 79 256 74 262C70 268 74 274 69 278', 'none', 2.4), e(72, 288, 3, 3, '#f0c050', 1.6));
  const sourcil = (s) => g(`translate(${450 + s * 31} ${233 - sourcils * .3}) scale(${s} 1) rotate(${-7 + sourcils})`,
    nu('M-20 5Q-4 -5 10 -6Q20 -5 27 4Q14 -1 4 1Q-8 2 -19 11Q-22 8 -20 5Z', N));
  const face = 'M385 214C380 250 383 285 392 306C402 330 430 354 450 354C470 354 498 330 508 306C517 285 520 250 515 214C512 190 490 180 450 180C410 180 388 190 385 214Z';
  // Ligne de cheveux bouclée
  let front = 'M380 226';
  const r = [[383, 212], [389, 200], [400, 192], [413, 188], [427, 186], [441, 185], [456, 185], [470, 186], [484, 188], [498, 192], [510, 200], [517, 212], [520, 226]];
  for (const q of r) front += `A8.5 8.5 0 0 0 ${q}`;
  return g(`rotate(${angle} 450 370) translate(450 370) scale(1.13) translate(-450 -366)`, AFRO, oreille(-1), oreille(1), p(face, PEAU, 4.5),
    nu('M515 214C520 250 517 285 508 306C498 330 470 352 452 352C480 338 494 305 498 270C500 245 502 225 500 205Z', OMBRE, .75),
    // barbe courte bien taillée
    nu('M384 262C385 290 389 304 396 315C410 340 434 354 450 354C466 354 490 340 504 315C511 304 515 290 516 262C511 285 506 300 494 314C482 331 466 341 450 341C434 341 418 331 406 314C394 300 389 285 384 262Z', CHEV, .85),
    nu('M421 312Q434 300 450 304Q466 300 479 312Q466 305 450 308Q434 305 421 312Z', CHEV, .8),
    nu('M441 337h18l-4 9h-10Z', CHEV, .8),
    nu(front + 'C512 196 490 177 450 176C410 177 388 196 380 226Z', CHEV), p(front, 'none', 3.4),
    nu('M404 281q10 -7 20 -3q-8 9 -20 3ZM446 216q8 -4 14 2q-7 4 -14 -2Z', LUM, .8),
    oeil(-1, yeux, regard), oeil(1, yeux, regard), sourcil(-1), sourcil(1),
    nu('M446 250Q449 272 446 286L455 287Q456 268 454 250Z', LUM, .6),
    p('M435 285Q431 294 438 296Q444 295 450 299Q456 295 462 296Q469 294 465 285', 'none', 3), p('M458 252Q461 262 460 271', 'none', 2, OMBRE),
    BOUCHES[bouche]());
}

const doigt = (d, x, y, a) => tube(d, PEAU, 19, 3.4) + `<ellipse cx="${x}" cy="${y}" rx="5.5" ry="4.5" fill="#d9a583" stroke="${N}" stroke-width="1.8" transform="rotate(${a} ${x} ${y})"/>`;

// Jambe droite qui donne un coup de pied vers la droite (0 = genou replié, 1 = pied dans la porte)
function jambeCoup(k) {
  const hx = 496, hy = 672, gx = 640 + k * 30, gy = 800 - k * 105, fx = 600 + k * 232, fy = 1010 - k * 330;
  const cote = (q1, q2, q3) => { const a = Math.atan2(gy - hy, gx - hx), b = Math.atan2(fy - gy, fx - gx), c = (a + b) / 2; return [[hx, hy, a, q1], [gx, gy, c, q2], [fx, fy, b, q3]].map(([x, y, t, q]) => `${x - Math.sin(t) * q} ${y + Math.cos(t) * q}`); };
  const A = cote(-64, -58, -52), B = cote(64, 54, 52), ang = Math.atan2(fy - gy, fx - gx) * 57.3 - 90;
  const gauche = 'M338 604L562 604C566 622 566 636 560 650L470 742L452 752C436 800 412 870 399 950C388 1050 368 1180 362 1292L238 1292C252 1180 274 1050 288 900C298 800 318 690 338 604Z';
  return g(`translate(${fx} ${fy}) rotate(${ang})`, p('M-54 -12L54 -12C60 14 98 26 110 46C116 58 112 66 106 68L-52 68C-60 44 -56 14 -54 -12Z', '#3b2a20', 5), p('M-55 54L112 54L108 72L-53 72Z', '#e9dcc5', 4))
    + p(`M${A[0]}L${A[1]}L${A[2]}L${B[2]}L${B[1]}L${B[0]}Z`, PANT, 5) + p(gauche, PANT, 5) + nu('M440 612H558C566 650 566 690 556 722C520 736 480 742 458 744Z', PANT);
}

// Bras levé qui cogne vers la droite (épaule 575,440 -> coude -> poing)
function brasFrappe(k) {
  const fx = 730 + k * 112, fy = 400, ex = 668 + k * 20, ey = 556 - k * 30;
  const a = Math.atan2(fy - ey, fx - ex), nx = -Math.sin(a), ny = Math.cos(a), b = Math.atan2(ey - 440, ex - 575), mx = -Math.sin(b), my = Math.cos(b);
  const P = (x, y, u, v, q) => `${x + u * q} ${y + v * q}`;
  const q = Math.max(-26, -36 / (1 + mx * nx + my * ny)), I = `${ex + (mx + nx) * q} ${ey + (my + ny) * q}`; // pli du coude
  const m = `M540 404C590 394 626 408 ${P((575 + ex) / 2 + 14, (440 + ey) / 2 - 6, mx, my, -40)}C${I} ${I} ${I}L${P(fx, fy, nx, ny, 25)}C${P((ex + fx) / 2, (ey + fy) / 2, nx, ny, 46)} ${P(ex, ey, nx, ny, 50)} ${P(ex - 10, ey + 12, mx, my, 34)}C${P((575 + ex) / 2, (440 + ey) / 2, mx, my, 56)} 580 560 556 530Z`;
  return p(m, PEAU, 5) + nu(`M${P(fx, fy, nx, ny, 22)}C${P((ex + fx) / 2, (ey + fy) / 2, nx, ny, 42)} ${P(ex, ey, nx, ny, 46)} ${P(ex - 10, ey + 12, mx, my, 31)}C${P((575 + ex) / 2, (440 + ey) / 2, mx, my, 50)} 590 556 562 528C610 530 ${P(ex, ey, mx, my, 14)} ${P(ex, ey, nx, ny, 26)}C${P((ex + fx) / 2, (ey + fy) / 2, nx, ny, 24)} ${P(fx, fy, nx, ny, 12)} ${P(fx, fy, nx, ny, 22)}Z`, OMBRE, .7)
    + p(`M${ex - 26} ${ey - 30}q14 2 22 14`, 'none', 3.2)
    + g(`translate(${fx} ${fy}) rotate(${-14 + k * 16})`, p('M-26 14C-34 -18 -32 -44 -14 -56C2 -66 34 -66 46 -56C56 -46 56 -6 46 6C34 18 -10 24 -26 14Z', PEAU, 4.8), nu('M-20 12C0 18 30 14 44 4C50 -4 52 -16 51 -26C40 -6 10 2 -24 -2Z', OMBRE, .6),
      p('M18 -60C12 -52 14 -46 20 -42L51 -43M20 -42C14 -36 14 -30 20 -25L53 -26M20 -25C14 -18 16 -12 22 -8L51 -9', 'none', 3.2), p('M-16 -34C-2 -44 14 -38 28 -24C36 -14 24 -4 14 -10C4 -16 -2 -18 -10 -16', PEAU, 3.6));
}

export function homme(o = {}) {
  const { frappe = null, corde = frappe === null, souffle = 0, pied = null, semelle = 0 } = o; // frappe : 0 = poing reculé, 1 = contre la porte
  const jambes = 'M338 604L562 604C582 690 602 800 612 900C626 1050 648 1180 662 1292L538 1292C532 1180 512 1050 501 950C488 870 468 800 452 752C436 800 412 870 399 950C388 1050 368 1180 362 1292L238 1292C252 1180 274 1050 288 900C298 800 318 690 338 604Z';
  const chaussure = (s) => g(`translate(450 0) scale(${s} 1)`, p('M96 1284L206 1284C212 1310 250 1322 262 1342C268 1354 264 1362 258 1364L98 1364C90 1340 94 1310 96 1284Z', '#3b2a20', 5), p('M95 1350L264 1350L260 1368L97 1368Z', '#e9dcc5', 4), p('M196 1306l22 -10M210 1318l20 -12', 'none', 4, '#e9dcc5'));
  const brasG = 'M358 404C312 398 274 424 262 470C250 508 202 544 186 588C180 606 196 634 216 660C238 690 262 714 290 726L330 668C308 650 286 620 268 592C292 574 318 548 342 520Z';
  const brasD = 'M542 404C588 398 624 424 634 470C648 520 668 584 670 640C672 694 660 744 656 786L606 786C604 736 604 696 596 652C586 604 570 560 556 520Z';
  return [
    corde ? tube('M640 800C690 720 700 740 672 860C650 960 610 1060 640 1130C660 1170 690 1120 680 1040C672 960 650 880 636 840', CORDE, 13) + tube('M630 840C590 940 580 1080 620 1180C650 1250 720 1270 760 1330', CORDE, 13) + tube('M634 830C620 920 612 1000 630 1060C650 1100 668 1030 650 850', CORDE, 13) : '',
    chaussure(-1), pied !== null ? jambeCoup(pied) : chaussure(1) + p(jambes, PANT, 5) +
    nu('M548 640C574 760 590 900 604 1040C618 1140 636 1220 644 1288L600 1288C596 1160 578 1000 562 900C550 800 546 720 548 640Z', PANT2, .8),
    nu('M330 660C312 780 300 900 290 1020C282 1110 268 1200 262 1284C284 1180 296 1090 304 1000C314 890 322 770 330 660Z', PANT2, .8),
    p((pied === null ? 'M452 752C450 730 452 716 452 700M452 752C434 734 424 722 412 716M452 752C468 732 480 722 494 718' : 'M452 752C470 730 490 716 512 706') + 'M300 1000q30 16 60 10' + (pied === null ? 'M600 1000q-30 16 -56 10' : '') + 'M470 628C476 670 474 700 456 716', 'none', 3.4),
    p('M350 404C390 396 404 384 406 366L406 316L494 316L494 366C496 384 510 396 550 404L540 450L360 450Z', PEAU, 4.5),
    nu('M408 322Q450 388 492 322L492 348Q450 396 408 350Z', OMBRE, .85),
    p('M420 372L436 398M480 372L464 398M398 404Q424 404 438 412M502 404Q476 404 462 412', 'none', 2.8),
    p(brasG, PEAU, 5), frappe !== null ? brasFrappe(frappe) : p(brasD, PEAU, 5) +
    nu('M632 472C646 520 666 584 667 640C669 694 657 744 653 783L634 783C640 730 646 690 640 640C634 580 622 520 612 470Z', OMBRE, .7),
    nu('M214 654C240 690 262 712 290 722L304 702C270 690 246 660 228 630C218 612 200 600 188 584C184 604 198 634 214 654Z', OMBRE, .7),
    nu('M286 432Q306 416 330 418Q306 434 296 462Q282 452 286 432Z' + (frappe === null ? 'M584 420Q606 424 612 448Q596 438 580 440Z' : ''), LUM, .75),
    p('M268 592C262 580 250 572 238 570M308 496C320 488 330 486 340 488' + (frappe === null ? 'M592 500C602 530 600 560 594 590M610 640Q620 650 634 648' : ''), 'none', 3.2),
    // débardeur
    g(`translate(450 612) scale(${1 + souffle * .008} ${1 + souffle * .006}) translate(-450 -612)`,
      p('M352 402L396 392C402 444 498 444 504 392L548 402C544 450 552 492 568 526C566 560 558 590 564 616L336 616C342 590 334 560 332 526C348 492 356 450 352 402Z', DEB, 5),
      nu('M546 404C542 450 550 492 565 526C563 560 555 588 560 613L528 613C542 570 544 530 532 500C524 470 524 430 530 400Z', DEB2),
      p('M392 486Q420 500 444 490M456 490Q484 500 510 484M450 500V530M350 596Q380 580 410 590M500 572Q530 580 544 596', 'none', 3)),
    p('M336 604Q450 622 564 604L567 634Q450 652 333 634Z', '#121214', 4.5), p('M366 611v28M384 613v28M524 612v28M541 610v28', 'none', 3.4),
    p('M424 612h52v34h-52Z', '#c99a3d', 4), p('M436 621h28v16h-28Z', '#121214', 3),
    // main sur la hanche
    doigt('M318 714L352 742', 356, 745, 40), doigt('M322 700L374 718', 379, 720, 18), doigt('M322 686L384 690', 389, 690, 4), doigt('M314 672Q340 650 372 656', 377, 657, 5),
    p('M276 712C292 738 318 738 332 724C342 712 346 690 342 676C340 664 332 656 318 654', PEAU, 4.4), nu('M272 708L320 650L336 668L338 700L326 722L300 728Z', PEAU),
    p('M334 676L346 678M334 700L348 704', 'none', 2.8),
    // main qui tient la corde
    corde ? tube('M668 778L690 738', CORDE, 17) : '',
    frappe !== null ? '' : p('M606 780C594 800 590 824 598 846C606 866 650 872 664 852C676 830 670 800 656 780Z', PEAU, 4.6) + nu('M609 770h44v22h-44Z', PEAU) +
    p('M612 866C606 850 608 836 614 826M630 868C624 852 626 836 632 826M648 864C644 850 644 838 650 828M598 820C612 806 632 812 640 826C632 836 618 832 604 838', 'none', 3.4),
    teteHomme(o),
    // pied vu de dessous : il traverse la porte vers nous
    semelle ? g(`translate(470 800) scale(${semelle}) rotate(8)`, p('M-70 -130C-90 -60 -84 60 -72 150C-60 210 60 210 72 150C84 60 90 -60 70 -130Z', PANT, 6), p('M-58 130C-76 70 -50 20 -56 -40C-74 -130 -40 -186 4 -186C52 -186 78 -130 62 -40C56 20 74 70 56 130C40 168 -40 168 -58 130Z', '#e9dcc5', 7), p('M-44 -120H48M-50 -92H54M-50 -64H52M-44 100H44M-42 72H44M-38 128H38', 'none', 6, '#a8946f')) : ''].join('');
}
