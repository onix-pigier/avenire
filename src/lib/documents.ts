import 'server-only';
import { statSync } from 'node:fs';
import { join } from 'node:path';
import type { Document } from '@/content/site';
import { dico, nombre, type Langue } from '@/i18n';
import { media } from './media';

/** Tout ce qu'il faut pour présenter un document : textes, poids lu sur le fichier, pages en images si elles existent. */
export function ficheDocument(d: Document, l: Langue) {
  const t = dico(l).documents, pdf = media(`pdf/${d.slug}.pdf`), [nom, detail] = t.liste[d.slug];
  const octets = pdf ? statSync(join(process.cwd(), 'public', pdf)).size : 0;
  const poids = octets >= 1e6 ? `${nombre(l, Math.round(octets / 1e5) / 10)} ${t.mo}` : `${Math.round(octets / 1e3)} ${t.ko}`;
  const images = Array.from({ length: d.pages }, (_, i) => media(`pdf/pages/${d.slug}/${i + 1}.webp`)).filter(x => x !== null);
  return { nom, detail, pdf, images, couverture: images[d.couverture - 1], genre: t.genres[d.genre], infos: `PDF ${t.langues[d.langue]}, ${d.pages} ${d.pages > 1 ? t.pages : t.page}, ${poids}`, fichier: `AVENI-RE-${d.slug}.pdf` };
}
