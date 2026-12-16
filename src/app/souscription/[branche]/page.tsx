import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Bento, Bouton, Icone, TetePage, TeteSection, Tuile } from '@/components/ui';
import { BRANCHES, FORMATIONS, enFr, unite } from '@/content/site';

type Props = { params: Promise<{ branche: string }> };
const trouver = async (p: Props['params']) => { const { branche } = await p; return BRANCHES.find(b => b.slug === branche); };
export const dynamicParams = false;
export const generateStaticParams = () => BRANCHES.map(b => ({ branche: b.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> { const b = await trouver(params); return b ? { title: b.nom, description: `${b.resume} Capacité : ${enFr(b.montant)} ${unite(b.montant)} FCFA.` } : {}; }

export default async function Branche({ params }: Props) {
  const b = await trouver(params); if (!b) notFound();
  const liees = FORMATIONS.filter(f => ({ incendie: /incendie/i, 'risques-techniques': /techniques/i, transport: /transport|marine/i, 'violence-politique': /politique/i } as Record<string, RegExp>)[b.slug]?.test(f.titre));
  return (<>
    <TetePage icone={b.icone} titre={b.nom} intro={b.resume} parent={{ nom: 'Toutes les branches', href: '/souscription' }} action={<Bouton href={`/contact?objet=facultative&branche=${b.slug}`} ton="principal">Soumettre un risque</Bouton>} />
    <section className="cadre section"><Bento>
      <Tuile className="justify-center lg:col-span-5"><p className="text-gris">Capacité disponible</p><p className="mt-1 text-[72px] font-semibold leading-none tracking-[-.05em] text-bleu">{enFr(b.montant)}</p><p className="mt-2 font-medium">{unite(b.montant)} de francs CFA</p><p className="mt-3 text-[15px] text-gris">La part accordée dépend de l’étude technique du risque.</p></Tuile>
      <Tuile fond="blanc" titre={b.slug === 'responsabilite-civile' ? 'Modes d’acceptation' : 'Garanties réassurées'} className="lg:col-span-7"><ul className="mt-3 divide-y divide-trait">{b.garanties.map(g => <li key={g} className="flex gap-3 py-2.5 leading-snug"><i aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-orange" />{g}</li>)}</ul></Tuile>
      {liees.map(f => <Tuile key={f.titre} fond="blanc" href="/assistance-technique#formations" titre={f.titre} texte={`${f.type}, ${f.animateur}`} suite="Voir les formations" className="lg:col-span-6" />)}
    </Bento></section>
    <section className="cadre section"><TeteSection titre="Les autres branches" /><ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">{BRANCHES.filter(x => x.slug !== b.slug).map(x => <li key={x.slug}><Link href={`/souscription/${x.slug}`} className="flex min-h-14 items-center gap-3 rounded-tuile border border-trait px-4 py-3 font-semibold leading-tight text-bleu transition-colors hover:border-bleu hover:bg-bleu hover:text-white"><Icone nom={x.icone} />{x.nom}</Link></li>)}</ul></section>
  </>);
}
