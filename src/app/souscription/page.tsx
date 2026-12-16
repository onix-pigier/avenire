import type { Metadata } from 'next';
import { Capacites } from '@/components/Capacites';
import { Bento, Bouton, Icone, Rond, TetePage, TeteSection, Tuile, type Fond } from '@/components/ui';
import { BRANCHES, enFr } from '@/content/site';

export const metadata: Metadata = { title: 'Souscription', description: 'Facultatives et traités : les capacités d’AVENI-RE par branche.' };
const FONDS: Fond[] = ['orange', 'bleu', 'clair', 'noir', 'peche', 'vif'];

export default function Souscription() {
  const max = Math.max(...BRANCHES.map(b => b.montant));
  return (<>
    <TetePage titre="Céder un risque, garder la main" intro="En facultative ou en traité, nous apportons la capacité qui vous manque." action={<Bouton href="/contact" ton="orange">Soumettre un risque</Bouton>}>
      <div aria-hidden className="absolute inset-y-0 right-0 hidden w-[46%] items-end gap-3 px-11 lg:flex">{BRANCHES.map((b, i) => <div key={b.slug} className={`flex flex-1 items-start justify-center rounded-t-full pt-5 ${i ? 'bg-bleu' : 'bg-orange text-noir'}`} style={{ height: `${18 + b.montant / max * 56}%` }}><Icone nom={b.icone} className="size-8" /></div>)}</div>
    </TetePage>
    <section className="cadre section"><Bento>
      <Tuile titre="Facultatives" texte="Au-delà de vos capacités automatiques, pour un risque à la fois. Nous acceptons dans toutes les branches, selon les capacités disponibles dans nos zones de couverture." className="min-h-90 lg:col-span-6"><div className="relative z-1 mt-auto pt-8"><Bouton href="/contact?objet=facultative">Placer une facultative</Bouton></div></Tuile>
      <Tuile fond="noir" titre="Traités" texte="Sur vos programmes depuis 2005, en suiveur ou en apériteur : automobile et responsabilité civile, marine, non marine." className="min-h-90 lg:col-span-6"><div className="relative z-1 mt-auto pt-8"><Bouton href="/contact?objet=traite" ton="orange">Parler d’un traité</Bouton></div></Tuile>
    </Bento></section>
    <section className="cadre section"><TeteSection titre="Nos capacités">Montants disponibles en francs CFA.</TeteSection><Capacites /></section>
    <section className="cadre section"><TeteSection titre="Les six branches" /><Bento>{BRANCHES.map((b, i) => (
      <Tuile key={b.slug} fond={FONDS[i]} href={`/souscription/${b.slug}`} titre={b.nom} texte={b.resume} className="lg:col-span-4"><div className="mt-auto flex items-end justify-between pt-8"><p className="text-6xl font-[560] leading-none tracking-[-.06em]">{enFr(b.montant)} <span className="text-lg tracking-tight">Md</span></p><Rond /></div></Tuile>))}</Bento></section>
  </>);
}
