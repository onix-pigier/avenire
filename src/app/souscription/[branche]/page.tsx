import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Bento, Bouton, Icone, Rond, TetePage, TeteSection, Tuile } from '@/components/ui';
import { BRANCHES, FORMATIONS, enFr, unite } from '@/content/site';
import { media } from '@/lib/media';

type Props = { params: Promise<{ branche: string }> };
const trouver = async (p: Props['params']) => { const { branche } = await p; return BRANCHES.find(b => b.slug === branche); };
export const dynamicParams = false;
export const generateStaticParams = () => BRANCHES.map(b => ({ branche: b.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> { const b = await trouver(params); return b ? { title: b.nom, description: `${b.resume} Capacité : ${enFr(b.montant)} ${unite(b.montant)} FCFA.` } : {}; }

export default async function Branche({ params }: Props) {
  const b = await trouver(params); if (!b) notFound();
  const photo = b.slug === 'transport' ? media('media/cargo.jpg') : null;
  const liees = FORMATIONS.filter(f => ({ incendie: /incendie/i, 'risques-techniques': /techniques/i, transport: /transport|marine/i, 'violence-politique': /politique/i } as Record<string, RegExp>)[b.slug]?.test(f.titre));
  return (<>
    <TetePage titre={b.nom} intro={b.resume} parent={{ nom: 'Toutes les branches', href: '/souscription' }} action={<Bouton href={`/contact?objet=facultative&branche=${b.slug}`} ton="orange">Soumettre un risque</Bouton>}>
      <div aria-hidden className="absolute -bottom-[12%] -right-[8%] hidden size-[min(620px,46vw)] place-items-center overflow-hidden rounded-full bg-bleu lg:grid">{photo ? <img src={photo} alt="" className="size-full object-cover" /> : <Icone nom={b.icone} className="size-[46%] stroke-[.9] text-orange" />}</div>
    </TetePage>
    <section className="cadre section"><Bento>
      <Tuile fond="bleu" className="min-h-100 lg:col-span-7"><p className="text-lg text-[#cfdcf6]">Capacité disponible</p><p className="mt-auto text-[clamp(96px,20vw,270px)] font-[560] leading-[.85] tracking-[-.075em]">{enFr(b.montant)}</p><p className="mt-[clamp(20px,3.4vw,48px)] text-2xl tracking-tight text-[#cfdcf6]">{unite(b.montant)} de francs CFA</p><p className="mt-3 text-[#cfdcf6]">La part accordée dépend de l’étude technique du risque.</p></Tuile>
      <Tuile titre={b.slug === 'responsabilite-civile' ? 'Modes d’acceptation' : 'Garanties réassurées'} className="lg:col-span-5"><ul className="mt-6 grid gap-2">{b.garanties.map(g => <li key={g} className="rounded-[20px] bg-white px-5 py-4 leading-snug">{g}</li>)}</ul></Tuile>
      {liees.map(f => <Tuile key={f.titre} fond="peche" href="/assistance-technique#formations" titre={f.titre} texte={`${f.type}, ${f.animateur}`} className="min-h-56 lg:col-span-6"><div className="mt-auto self-end"><Rond /></div></Tuile>)}
    </Bento></section>
    <section className="cadre section"><TeteSection titre="Les autres branches" /><div className="grid gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-5">{BRANCHES.filter(x => x.slug !== b.slug).map(x => <Tuile key={x.slug} href={`/souscription/${x.slug}`} titre={<span className="text-2xl">{x.nom}</span>} className="min-h-50 sm:col-span-1! lg:p-6"><div className="mt-auto flex items-end justify-between"><Icone nom={x.icone} className="size-9" /><Rond /></div></Tuile>)}</div></section>
  </>);
}
