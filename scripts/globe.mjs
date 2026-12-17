// Peint la carte du globe une fois pour toutes : le navigateur reçoit une image, pas des contours à calculer.
// À relancer seulement si la zone CIMA ou la zone de couverture change dans globe.json : node scripts/globe.mjs
import { readFileSync } from 'node:fs';
import { geoEquirectangular, geoPath } from 'd3-geo';
import sharp from 'sharp';

const terres = JSON.parse(readFileSync(new URL('globe.json', import.meta.url))), L = 4096, H = 2048;
const trace = geoPath(geoEquirectangular().fitSize([L, H], { type: 'Sphere' }));
const formes = [['reste', '#2c5cb0'], ['couverture', '#a9bfe8'], ['cima', '#eb6d32']].map(([c, f]) => `<path d="${trace(terres[c])}" fill="${f}"/>`).join('');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${L}" height="${H}"><rect width="${L}" height="${H}" fill="#0f3a86"/>${formes}<path d="${trace(terres.frontieres)}" fill="none" stroke="#0f3a86" stroke-width="3.5"/></svg>`;
for (const l of [4096, 2048]) { const { size } = await sharp(Buffer.from(svg), { limitInputPixels: false }).resize(l).webp({ lossless: true, effort: 6 }).toFile(`public/globe/carte-${l}.webp`); console.log(l, Math.round(size / 1024), 'Ko'); }
