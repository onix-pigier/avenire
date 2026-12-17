import type { Metadata } from 'next';
import { CarteActu, Une } from '@/components/Actus';
import { Donnees } from '@/components/Donnees';
import { TeteSection } from '@/components/ui';
import { Video } from '@/components/Video';
import { ACTUALITES } from '@/content/actualites';
import { VIDEOS } from '@/content/site';
import { dico, langueDe, meta, type Parametres } from '@/i18n';
import { ariane } from '@/lib/seo';

export async function generateMetadata({ params }: Parametres): Promise<Metadata> { const l = await langueDe(params), t = dico(l).actualites; return meta(l, '/actualites', t.seo, t.description); }
const VIGNETTES = ['conseil', 'immeuble', 'formation', 'entrepot', 'visite'] as const;

export default async function Actualites({ params }: Parametres) {
  const l = await langueDe(params), d = dico(l), t = d.actualites;
  return (<>
    <Donnees d={ariane(l, [t.titre, '/actualites'])} />
    <section className="cadre pt-32 lg:pt-40"><h1 className="t-page text-bleu">{t.titre}</h1><p className="mb-8 mt-3 text-lg text-gris lg:mb-11">{t.intro}</p><Une l={l} />
      {ACTUALITES.length > 4 && <div className="mt-3 grid gap-3 sm:grid-cols-6 lg:grid-cols-12">{ACTUALITES.slice(4).map(a => <CarteActu key={a.slug} article={a} l={l} className="sm:col-span-6! lg:flex-row lg:items-center lg:col-span-12! lg:[&>span:first-child]:w-[34%] lg:[&>span:first-child]:shrink-0 lg:[&>span:last-child]:p-8" />)}</div>}</section>
    <section className="cadre section"><TeteSection titre={t.videos} /><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">{VIDEOS.map((id, i) => <Video key={id} id={id} titre={t.titres[i]} photo={VIGNETTES[i]} className={i < 2 ? 'lg:col-span-3' : 'sm:max-lg:last:col-span-2 lg:col-span-2'} />)}</div></section>
  </>);
}
