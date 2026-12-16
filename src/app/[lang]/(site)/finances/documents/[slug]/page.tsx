import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Bouton, Icone } from '@/components/ui';
import { DOCUMENTS } from '@/content/site';
import { dico, langueDe, meta, type Parametres } from '@/i18n';
import { Lien } from '@/i18n/Contexte';
import { media } from '@/lib/media';

type Props = Parametres<{ slug: string }>;
const trouver = async (p: Props['params']) => { const { slug } = await p; return DOCUMENTS.find(d => d === slug); };
export const generateStaticParams = () => DOCUMENTS.map(slug => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> { const l = await langueDe(params), s = await trouver(params); if (!s) return {}; const [n, x] = dico(l).finances.liste[s]; return meta(l, `/finances/documents/${s}`, s.startsWith('depliant') ? `${n}, ${x.toLowerCase()}` : n, `${n}. ${x}. ${dico(l).finances.documentSeo}`); }

export default async function Document({ params }: Props) {
  const l = await langueDe(params), s = await trouver(params), t = dico(l).finances; if (!s) notFound();
  const pdf = media(`pdf/${s}.pdf`), [nom, detail] = t.liste[s];
  return (
    <section className="cadre pt-32 lg:pt-38">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-6"><div><Lien href="/finances#documents" className="mb-2 inline-flex min-h-11 items-center gap-2 font-medium text-gris hover:text-bleu"><Icone nom="avance" className="size-4 rotate-180" />{t.tous}</Lien><h1 className="t-page text-bleu">{nom}</h1><p className="mt-2 text-lg text-gris">{detail}</p></div>
        {pdf && <div className="flex flex-wrap gap-2"><a href={pdf} target="_blank" rel="noreferrer" className="inline-flex h-13 items-center rounded-full px-6 font-semibold text-bleu shadow-[inset_0_0_0_1.5px_currentColor] transition-colors hover:bg-bleu hover:text-white">{t.pleinEcran}</a><a href={pdf} download className="inline-flex h-13 items-center rounded-full bg-orange px-6 font-semibold text-nuit transition-colors hover:bg-bleu hover:text-white">{t.telecharger}</a></div>}</div>
      {pdf ? <div className="relative h-[86svh] overflow-hidden rounded-panneau bg-fond"><div className="absolute inset-0 grid animate-attente place-items-center text-ciel"><Icone nom="journal" className="size-20 stroke-1" /></div><iframe src={pdf} title={nom} className="relative size-full" /></div>
        : <div className="grid min-h-100 content-center justify-items-center gap-4 rounded-panneau bg-fond p-8 text-center"><span className="grid size-18 place-items-center rounded-full bg-clair text-bleu"><Icone nom="journal" className="size-8" /></span><p className="t-2 text-bleu">{t.absent}</p><p className="max-w-[44ch] text-gris">{t.absentTexte}</p><Bouton href="/contact?objet=documents" ton="principal">{t.demander}</Bouton></div>}
    </section>
  );
}
