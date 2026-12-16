import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CarteDocument } from '@/components/Documents';
import { Donnees } from '@/components/Donnees';
import { Lecteur } from '@/components/Lecteur';
import { Bouton, Icone, TeteSection } from '@/components/ui';
import { DOCUMENTS } from '@/content/site';
import { dico, langueDe, meta, type Parametres } from '@/i18n';
import { Lien } from '@/i18n/Contexte';
import { ficheDocument } from '@/lib/documents';
import { ariane } from '@/lib/seo';

type Props = Parametres<{ slug: string }>;
const trouver = async (p: Props['params']) => { const { slug } = await p; return DOCUMENTS.find(d => d.slug === slug); };
export const generateStaticParams = () => DOCUMENTS.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> { const l = await langueDe(params), d = await trouver(params); if (!d) return {}; const t = dico(l).documents, [n, x] = t.liste[d.slug]; return meta(l, `/documents/${d.slug}`, n, `${n} : ${x.toLowerCase()}. ${t.suffixe}`); }

export default async function PageDocument({ params }: Props) {
  const l = await langueDe(params), d = await trouver(params), t = dico(l).documents; if (!d) notFound();
  const f = ficheDocument(d, l), autres = DOCUMENTS.filter(x => x.slug !== d.slug).sort((a, b) => Number(b.genre === d.genre) - Number(a.genre === d.genre)).slice(0, 4);
  return (<>
    <Donnees d={ariane(l, [t.titre, '/documents'], [f.nom, `/documents/${d.slug}`])} />
    <section className="cadre pt-32 lg:pt-38">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-6"><div><Lien href="/documents" className="mb-2 inline-flex min-h-11 items-center gap-2 font-medium text-gris hover:text-bleu"><Icone nom="avance" className="size-4 rotate-180" />{t.tous}</Lien><h1 className="t-page text-bleu">{f.nom}</h1><p className="mt-2 text-lg text-gris">{f.detail}. {f.infos}.</p></div>
        {f.pdf && <div className="flex flex-wrap gap-2"><a href={f.pdf} target="_blank" rel="noreferrer" className="inline-flex h-13 items-center rounded-full px-6 font-semibold text-bleu shadow-[inset_0_0_0_1.5px_currentColor] transition-colors hover:bg-bleu hover:text-white">{t.pleinEcran}</a><a href={f.pdf} download={f.fichier} className="inline-flex h-13 items-center rounded-full bg-orange px-6 font-semibold text-nuit transition-colors hover:bg-bleu hover:text-white">{t.telechargerPdf}</a></div>}</div>
      {f.pdf ? <Lecteur pdf={f.pdf} nom={f.nom} images={f.images} mot={t.page} />
        : <div className="grid min-h-100 content-center justify-items-center gap-4 rounded-panneau bg-fond p-8 text-center"><span className="grid size-18 place-items-center rounded-full bg-clair text-bleu"><Icone nom="journal" className="size-8" /></span><p className="t-2 text-bleu">{t.absent}</p><p className="max-w-[44ch] text-gris">{t.absentTexte}</p><Bouton href="/contact?objet=documents" ton="principal">{t.demander}</Bouton></div>}
    </section>
    <section className="cadre section"><TeteSection titre={t.autres} /><ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{autres.map(x => <CarteDocument key={x.slug} document={x} l={l} />)}</ul></section>
  </>);
}
