import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Donnees } from '@/components/Donnees';
import { Bento, Bouton, Icone, TetePage, TeteSection, Tuile } from '@/components/ui';
import { BRANCHES } from '@/content/site';
import { branches, dico, langueDe, meta, type Parametres } from '@/i18n';
import { Lien } from '@/i18n/Contexte';
import { ariane } from '@/lib/seo';

type Props = Parametres<{ branche: string }>;
// Formations liées à la branche, par position dans la liste (la même en français et en anglais).
const LIEES: Record<string, number[]> = { incendie: [5, 12], 'risques-techniques': [3, 10], transport: [0, 7], 'violence-politique': [6, 15] };
export const generateStaticParams = () => BRANCHES.map(b => ({ branche: b.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = await langueDe(params), { branche } = await params, t = dico(l), b = branches(l).find(x => x.slug === branche);
  return b ? meta(l, `/souscription/${b.slug}`, l === 'fr' ? `Réassurance ${b.nom.toLowerCase()}` : `${b.nom} reinsurance`, `${b.resume} ${t.commun.capacite.label} : ${b.montantTexte} ${b.unite} ${t.commun.capacite.devise}.`, `/photos/${b.photo}.jpg`) : {};
}

export default async function Branche({ params }: Props) {
  const l = await langueDe(params), { branche } = await params, d = dico(l), t = d.souscription, toutes = branches(l), b = toutes.find(x => x.slug === branche); if (!b) notFound();
  const liees = (LIEES[b.slug] ?? []).map(i => d.formations[i]);
  return (<>
    <Donnees d={ariane(l, [d.commun.menu.souscription, '/souscription'], [b.nom, `/souscription/${b.slug}`])} />
    <TetePage photo={b.photo} titre={b.nom} intro={b.resume} parent={{ nom: t.toutes, href: '/souscription' }} action={<Bouton href={`/contact?objet=facultative&branche=${b.slug}`} ton="principal">{d.commun.nav.soumettre}</Bouton>} />
    <section className="cadre section"><div className="grid gap-3 lg:grid-cols-[1fr_1.4fr]">
      <div className="sombre flex flex-col justify-between gap-10 rounded-panneau bg-bleu p-7 lg:p-11"><p className="flex items-center gap-3 text-lg"><span className="grid size-13 place-items-center rounded-full bg-cobalt"><Icone nom={b.icone} /></span>{d.commun.capacite.label}</p><div><p className="text-[clamp(88px,10vw,156px)] font-[580] leading-[.85] tracking-[-.07em]">{b.montantTexte}</p><p className="mt-5 text-xl font-medium">{b.unite} {d.commun.capacite.devise}</p><p className="mt-2 max-w-[34ch] text-brume">{t.part}</p></div></div>
      <div className="rounded-panneau bg-fond p-7 lg:p-11"><h2 className="t-1 text-bleu">{b.slug === 'responsabilite-civile' ? d.commun.capacite.modes : t.garanties}</h2><ul className="mt-6 divide-y divide-trait">{b.garanties.map(g => <li key={g} className="flex gap-4 py-4.5 text-lg leading-snug"><span className="grid size-8 shrink-0 place-items-center rounded-full bg-clair text-bleu"><Icone nom="coche" className="size-4 stroke-[2.6]" /></span><span className="pt-0.5">{g}</span></li>)}</ul></div>
    </div></section>
    {liees.length > 0 && <section className="cadre section"><TeteSection titre={t.liees} /><Bento>{liees.map(([type, titre, animateur]) => <Tuile key={titre} fond="clair" icone="ecole" href="/assistance-technique#formations" titre={titre} texte={`${d.commun.formations.types[type as 'atelier']}, ${animateur}`} suite={t.formations} className="lg:col-span-6" />)}</Bento></section>}
    <section className="cadre section"><TeteSection titre={t.autres} /><ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">{toutes.filter(x => x.slug !== b.slug).map(x => <li key={x.slug}><Lien href={`/souscription/${x.slug}`} className="group flex h-full items-center gap-3 rounded-tuile bg-fond p-4 text-lg font-semibold leading-tight text-bleu transition-colors hover:bg-bleu hover:text-white lg:flex-col lg:items-start lg:gap-10 lg:p-6"><Icone nom={x.icone} className="size-7" />{x.nom}</Lien></li>)}</ul></section>
  </>);
}
