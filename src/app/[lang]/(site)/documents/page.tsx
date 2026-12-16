import type { Metadata } from 'next';
import { CarteDocument } from '@/components/Documents';
import { Donnees } from '@/components/Donnees';
import { Bouton, Icone } from '@/components/ui';
import { DOCUMENTS } from '@/content/site';
import { dico, langueDe, meta, type Parametres } from '@/i18n';
import { ariane } from '@/lib/seo';

export async function generateMetadata({ params }: Parametres): Promise<Metadata> { const l = await langueDe(params), t = dico(l).documents; return meta(l, '/documents', t.seo, t.description); }

export default async function Documents({ params }: Parametres) {
  const l = await langueDe(params), t = dico(l).documents;
  return (<>
    <Donnees d={ariane(l, [t.titre, '/documents'])} />
    <section className="cadre pt-32 lg:pt-40"><h1 className="t-page text-bleu">{t.titre}</h1><p className="mb-8 mt-3 text-lg text-gris lg:mb-11">{t.intro}</p>
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[...DOCUMENTS].sort((a, b) => Number(b.langue === l && b.genre === 'presentation') - Number(a.langue === l && a.genre === 'presentation')).map(d => <CarteDocument key={d.slug} document={d} l={l} />)}
        <li className="sombre flex min-h-80 flex-col rounded-tuile bg-bleu p-6 lg:p-8"><span className="grid size-13 place-items-center rounded-full bg-cobalt"><Icone nom="balance" /></span><h2 className="t-2 mt-auto pt-10">{t.demande[0]}</h2><p className="mb-6 mt-2 text-brume">{t.demande[1]}</p><Bouton href="/contact?objet=documents" ton="blanc">{t.demande[2]}</Bouton></li>
      </ul></section>
  </>);
}
