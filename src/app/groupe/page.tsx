import type { Metadata } from 'next';
import { Globe } from '@/components/Globe';
import { Bento, Bouton, Rond, TetePage, Tuile } from '@/components/ui';
import { DIRECTION } from '@/content/site';

export const metadata: Metadata = { title: 'Le groupe', description: 'Direction, gouvernance et bureaux d’AVENI-RE.' };
const initiales = (n: string) => { const m = n.split(' '); return m[0][0] + m[m.length - 1][0]; };
const TEINTES = ['bg-bleu text-white', 'bg-orange', 'bg-noir text-white'];

export default function Groupe() {
  return (<>
    <TetePage titre="Vingt ans à porter les risques du continent" intro="Créée le 25 octobre 2004 à Abidjan, AVENI-RE reste une compagnie à capitaux privés." fond="bleu" action={<Bouton href="/groupe/mot-du-fondateur" ton="orange">Le mot du fondateur</Bouton>}><p aria-hidden className="absolute -bottom-[.16em] right-0 hidden text-[30vw] font-[640] leading-none tracking-[-.08em] text-[#143f9c] lg:block">2004</p></TetePage>
    <section className="cadre section"><Globe /></section>
    <section className="cadre pt-2 sm:pt-3"><Bento>
      <Tuile titre="La direction" className="lg:col-span-7 sm:col-span-6"><ul className="mt-6 grid gap-1 lg:grid-cols-2">{DIRECTION.map((p, i) => <li key={p.nom} className="flex items-center gap-3.5 rounded-full bg-white p-1.75 leading-tight"><span aria-hidden className={`grid size-12 shrink-0 place-items-center rounded-full text-[15px] font-semibold ${TEINTES[i % 3]}`}>{initiales(p.nom)}</span><span><b className="font-[560]">{p.nom}</b><span className="block text-sm text-gris">{p.role}</span></span></li>)}</ul></Tuile>
      <Tuile fond="noir" href="/groupe/gouvernance" titre="Gouvernance" texte="L’assemblée générale, le conseil d’administration et ses deux comités." className="sm:col-span-6 lg:col-span-5"><div className="mt-auto self-end"><Rond /></div></Tuile>
    </Bento></section>
  </>);
}
