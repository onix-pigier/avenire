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
    <section className="cadre pt-26 lg:pt-30">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-5"><div><Link href="/finances#documents" className="mb-2 inline-flex min-h-11 items-center font-medium text-bleu underline underline-offset-4">Tous les documents</Link><h1 className="t-page text-bleu">{d.nom}</h1><p className="mt-1 text-gris">{d.detail}</p></div>
        {pdf && <a href={pdf} download className="inline-flex h-12 items-center rounded-full bg-orange px-6 font-semibold text-nuit transition-colors hover:bg-bleu hover:text-white">Télécharger le PDF</a>}</div>
      <div className="overflow-hidden rounded-panneau bg-fond">{pdf ? <iframe src={pdf} title={d.nom} className="h-[85svh] w-full" />
        : <div className="grid min-h-64 content-center justify-items-center gap-3 p-8 text-center"><p className="t-2">Le PDF n’est pas encore importé</p><p className="max-w-[44ch] text-gris">Lancez <code className="rounded bg-white px-2 py-0.5">npm run assets</code>, ou déposez le fichier dans <code className="rounded bg-white px-2 py-0.5">public/documents/{slug}.pdf</code>.</p></div>}</div>
    </section>
  );
}
