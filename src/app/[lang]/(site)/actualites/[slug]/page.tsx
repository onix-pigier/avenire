import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CarteActu, photoDe, Visuel } from '@/components/Actus';
import { Donnees } from '@/components/Donnees';
import { Icone, TeteSection } from '@/components/ui';
import { ACTUALITES, enLangue } from '@/content/actualites';
import { URL_SITE } from '@/content/site';
import { adresse, dico, langueDe, meta, type Parametres } from '@/i18n';
import { Lien } from '@/i18n/Contexte';
import { ariane, editeur } from '@/lib/seo';

type Props = Parametres<{ slug: string }>;
export const generateStaticParams = () => ACTUALITES.map(a => ({ slug: a.slug }));
const trouver = async (p: Props['params']) => { const { slug } = await p; return ACTUALITES.find(a => a.slug === slug); };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = await langueDe(params), brut = await trouver(params); if (!brut) return {};
  const a = enLangue(brut, l), m = meta(l, `/actualites/${a.slug}`, a.titre, a.chapo, photoDe(a) ?? `/photos/${a.photo}.jpg`);
  return { ...m, openGraph: { ...m.openGraph, type: 'article', publishedTime: a.date } };
}

export default async function Actualite({ params }: Props) {
  const l = await langueDe(params), brut = await trouver(params), t = dico(l).actualites; if (!brut) notFound();
  const a = enLangue(brut, l), vraie = photoDe(a), chemin = `/actualites/${a.slug}`;
  return (<>
    <Donnees d={ariane(l, [t.titre, '/actualites'], [a.titre, chemin])} />
    <Donnees d={{ '@context': 'https://schema.org', '@type': 'NewsArticle', headline: a.titre, description: a.chapo, datePublished: a.date, inLanguage: l, image: URL_SITE + (vraie ?? `/photos/${a.photo}.jpg`), mainEntityOfPage: URL_SITE + adresse(l, chemin), author: editeur, publisher: editeur }} />
    <article className="cadre pt-32 lg:pt-38">
      <header className="mx-auto max-w-[980px]"><p className="flex flex-wrap items-center gap-x-6"><Lien href="/actualites" className="inline-flex min-h-11 items-center gap-2 font-medium text-gris hover:text-bleu"><Icone nom="avance" className="size-4 rotate-180" />{t.toutes}</Lien><time dateTime={a.date} className="text-gris">{a.dateTexte}</time></p><h1 className="t-page mt-3 text-bleu">{a.titre}</h1></header>
      <div className={`relative mx-auto mt-8 overflow-hidden rounded-panneau ${vraie ? 'aspect-[3/2] max-w-[980px] sm:aspect-[2/1]' : 'aspect-[3/2] sm:aspect-[21/9]'}`}><Visuel article={a} priorite /></div>
      <div className="mx-auto mt-9 grid max-w-[720px] gap-5 text-lg leading-relaxed lg:text-xl lg:leading-relaxed"><p className="text-2xl font-semibold leading-snug tracking-tight text-bleu">{a.chapo}</p>{a.corps.map(p => <p key={p}>{p}</p>)}{a.source && <p className="text-base text-gris">{t.source} : <a href={a.source.href} target="_blank" rel="noreferrer" className="underline underline-offset-4">{a.source.nom}</a></p>}</div>
    </article>
    <section className="cadre section"><TeteSection titre={t.ensuite} /><div className="grid gap-3 sm:grid-cols-6 lg:grid-cols-12">{ACTUALITES.filter(x => x.slug !== a.slug).slice(0, 3).map(x => <CarteActu key={x.slug} article={x} l={l} className="last:sm:col-span-6 lg:col-span-4! lg:last:col-span-4" />)}</div></section>
  </>);
}
