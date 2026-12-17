// Icônes du site, tirées du « A » du logo officiel. À relancer si le logo change : node scripts/icones.mjs
import { writeFileSync } from 'node:fs';
import sharp from 'sharp';

// Le symbole occupe le coin haut gauche du logo. Le blanc couvre le début du « V » de VENI-RE.
const base = await sharp('public/marque/logo.png').extract({ left: 0, top: 0, width: 287, height: 182 }).flatten({ background: '#fff' })
  .composite([{ input: { create: { width: 29, height: 112, channels: 3, background: '#fff' } }, left: 258, top: 70 }]).png().toBuffer();
const carre = async (cote, marge) => {
  const large = Math.round(cote * (1 - 2 * marge)), symbole = await sharp(base).resize({ width: large, kernel: 'lanczos3' }).toBuffer();
  return sharp({ create: { width: cote, height: cote, channels: 3, background: '#fff' } }).composite([{ input: symbole, gravity: 'centre' }]).png({ palette: cote > 48, quality: 90 }).toBuffer();
};
writeFileSync('src/app/icon.png', await carre(192, .05));
writeFileSync('src/app/apple-icon.png', await carre(180, .1));
writeFileSync('public/marque/icone-192.png', await carre(192, .05));
writeFileSync('public/marque/icone-512.png', await carre(512, .05));
writeFileSync('public/marque/icone-masque-512.png', await carre(512, .19)); // Android découpe les bords en rond

// favicon.ico : demandé en direct par Google, les messageries et les favoris, sans lire la page. Trois images PNG dans un conteneur ICO.
const tailles = [16, 32, 48], images = await Promise.all(tailles.map(t => carre(t, 0))), tete = Buffer.alloc(6 + 16 * tailles.length);
tete.writeUInt16LE(1, 2); tete.writeUInt16LE(tailles.length, 4);
let place = tete.length;
tailles.forEach((t, i) => { const o = 6 + 16 * i; tete.writeUInt8(t, o); tete.writeUInt8(t, o + 1); tete.writeUInt16LE(1, o + 4); tete.writeUInt16LE(24, o + 6); tete.writeUInt32LE(images[i].length, o + 8); tete.writeUInt32LE(place, o + 12); place += images[i].length; });
writeFileSync('src/app/favicon.ico', Buffer.concat([tete, ...images]));
