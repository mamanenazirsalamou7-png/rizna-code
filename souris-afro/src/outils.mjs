// Petites aides de dessin : tout est du SVG, trait noir épais + aplats.
export const N = '#0b0807';
export const p = (d, fill = 'none', w = 4, stroke = N) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
export const nu = (d, fill, o = 1) => `<path d="${d}" fill="${fill}" opacity="${o}"/>`;
export const e = (x, y, rx, ry, fill, w = 0, extra = '') =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${w ? `stroke="${N}" stroke-width="${w}"` : ''} ${extra}/>`;
export const g = (t, ...c) => `<g transform="${t}">${c.join('')}</g>`;
// Membre / corde : un trait épais coloré avec son contour.
export const tube = (d, col, w, bord = 4) => p(d, 'none', w + bord * 2) + p(d, 'none', w, col);
// Hasard stable (même dessin à chaque image).
export const hasard = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
