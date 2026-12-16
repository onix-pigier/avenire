import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CarteActu, Visuel } from '@/components/Actus';
import { Bento, TeteSection } from '@/components/ui';
import { ACTUALITES } from '@/content/actualites';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => ACTUALITES.map(a => ({ slug: a.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { slug } = await params, a = ACTUALITES.find(x => x.slug === slug); return { title: a?.titre, description: a?.chapo }; }

export default async function Actualite({ params }: Props) {
  const { slug } = await params, i = ACTUALITES.findIndex(x => x.slug === slug); if (i < 0) notFound();
  const a = ACTUALITES[i];
  return (<>
    <article className="cadre pt-32 lg:pt-36">
      <header className="px-2 lg:px-7"><p className="flex flex-wrap items-center gap-4"><Link href="/actualites" className="inline-flex h-11 items-center rounded-full bg-clair px-5 text-base font-[520]">Toutes les actualités</Link><time dateTime={a.date} className="text-gris">{a.dateTexte}</time></p><h1 className="t-1 mt-6 max-w-[14em] text-[clamp(40px,6.6vw,96px)]">{a.titre}</h1></header>
      <div className="mt-8 h-[clamp(260px,44vw,580px)] overflow-hidden rounded-panneau lg:mt-12"><Visuel article={a} i={i} /></div>
      <div className="mx-auto mt-10 grid max-w-[68ch] gap-6 px-2 text-xl leading-relaxed lg:mt-16"><p className="text-2xl font-[540] leading-snug tracking-tight">{a.chapo}</p>{a.corps.map(p => <p key={p}>{p}</p>)}{a.source && <p className="text-base text-gris">Source : <a href={a.source.href} target="_blank" rel="noreferrer" className="underline underline-offset-4">{a.source.nom}</a></p>}</div>
    </article>
    <section className="cadre section"><TeteSection titre="À lire ensuite" /><Bento>{ACTUALITES.map((x, k) => [x, k] as const).filter(([x]) => x.slug !== slug).slice(0, 3).map(([x, k]) => <CarteActu key={x.slug} article={x} i={k} className="lg:col-span-4" />)}</Bento></section>
  </>);
}
