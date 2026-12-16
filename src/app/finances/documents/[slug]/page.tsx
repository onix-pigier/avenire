import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DOCUMENTS } from '@/content/site';
import { media } from '@/lib/media';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => DOCUMENTS.map(d => ({ slug: d.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> { const { slug } = await params; return { title: DOCUMENTS.find(d => d.slug === slug)?.nom }; }

export default async function Document({ params }: Props) {
  const { slug } = await params, d = DOCUMENTS.find(x => x.slug === slug); if (!d) notFound();
  const pdf = media(`documents/${slug}.pdf`);
  return (
    <section className="cadre pt-32">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5 px-2 lg:px-7"><div><Link href="/finances#documents" className="mb-5 inline-flex h-11 items-center rounded-full bg-clair px-5 text-base font-[520]">Tous les documents</Link><h1 className="t-1">{d.nom}</h1><p className="mt-3 text-lg text-gris">{d.detail}</p></div>
        {pdf && <a href={pdf} download className="inline-flex h-14 items-center rounded-full bg-noir px-6.5 font-[560] text-white hover:bg-orange hover:text-noir">Télécharger le PDF</a>}</div>
      <div className="overflow-hidden rounded-panneau bg-clair">{pdf ? <iframe src={pdf} title={d.nom} className="h-[85svh] w-full" />
        : <div className="grid min-h-90 content-center justify-items-center gap-3 p-8 text-center"><p className="t-2">Le PDF n’est pas encore importé</p><p className="max-w-[44ch] text-gris">Lancez <code className="rounded bg-white px-2 py-0.5">npm run assets</code>, ou déposez le fichier dans <code className="rounded bg-white px-2 py-0.5">public/documents/{slug}.pdf</code>.</p></div>}</div>
    </section>
  );
}
