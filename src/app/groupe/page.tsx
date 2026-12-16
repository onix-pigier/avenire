import type { Metadata } from 'next';
import { Globe } from '@/components/Globe';
import { Bouton, TetePage, TeteSection } from '@/components/ui';
import { DIRECTION } from '@/content/site';

export const metadata: Metadata = { title: 'Le groupe', description: 'Direction, gouvernance et bureaux d’AVENI-RE.' };
const initiales = (n: string) => { const m = n.split(' '); return m[0][0] + m[m.length - 1][0]; };

export default function Groupe() {
  return (<>
    <TetePage icone="globe" titre="Le groupe AVENI-RE" intro="Créée à Abidjan le 25 octobre 2004, AVENI-RE est la première compagnie de réassurance à capitaux privés de la zone CIMA." action={<Bouton href="/groupe/mot-du-fondateur">Le mot du fondateur</Bouton>} />
    <section className="cadre section"><TeteSection titre="La direction" action={<Bouton href="/groupe/gouvernance" ton="lien" className="text-bleu">Conseil et gouvernance</Bouton>} /><ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{DIRECTION.map(p => <li key={p.nom} className="flex items-center gap-3 rounded-tuile border border-trait p-3.5 leading-tight"><span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-clair text-sm font-semibold text-bleu">{initiales(p.nom)}</span><span><b className="font-semibold text-bleu">{p.nom}</b><span className="mt-0.5 block text-sm text-gris">{p.role}</span></span></li>)}</ul></section>
    <section className="cadre section"><Globe /></section>
  </>);
}
