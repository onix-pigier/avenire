import type { Metadata } from 'next';
import Link from 'next/link';
import { Anneau } from '@/components/Anneau';
import { Barres } from '@/components/Barres';
import { Bento, Rond, TetePage, TeteSection, Tuile } from '@/components/ui';
import { CAPITAL, DOCUMENTS, NOTATION } from '@/content/site';

export const metadata: Metadata = { title: 'Finances', description: 'Chiffres clés, notation Bloomfield, actionnariat et états financiers.' };

export default function Finances() {
  return (<>
    <TetePage fond="vif" titre="Des comptes ouverts" intro="19,8 milliards de francs CFA de primes émises en 2024, et un bilan de 61,3 milliards."><div aria-hidden className="absolute bottom-0 right-11 hidden h-[78%] w-[40%] items-end gap-4 lg:flex">{[53.7, 61.3].map((v, i) => <div key={v} className={`flex-1 rounded-t-panneau p-7 ${i ? 'bg-orange text-noir' : 'bg-bleu'}`} style={{ height: `${v / 61.3 * 100}%` }}><p className="text-6xl font-[560] tracking-[-.05em]">{String(v).replace('.', ',')}</p><p className="mt-1">milliards de bilan en {2023 + i}</p></div>)}</div></TetePage>
    <section className="cadre section"><Bento>
      <Tuile fond="bleu" titre="2024 face à 2023" className="sm:col-span-6 lg:col-span-7"><Barres /></Tuile>
      <Tuile fond="orange" titre="Notation Bloomfield" texte={`Perspective ${NOTATION.perspective}. ${NOTATION.validite}`} className="min-h-100 sm:col-span-6 lg:col-span-5"><div className="mt-auto flex gap-8 pt-6"><p><span className="t-num block">A-</span>Long terme</p><p><span className="t-num block">A2</span>Court terme</p></div></Tuile>
      <Tuile titre="Actionnariat" texte="17 549 710 000 FCFA de capital entièrement libéré. Objectif : 22 milliards à l’horizon 2029." className="sm:col-span-6 lg:col-span-12 lg:min-h-95"><div className="mt-8 grid items-center gap-8 sm:grid-cols-[220px_1fr] lg:mt-auto"><Anneau className="w-55 max-sm:mx-auto" /><ul className="grid gap-2 sm:grid-cols-2">{CAPITAL.map(c => <li key={c.nom} className="flex items-center gap-4 rounded-tuile bg-white p-5"><i className="size-5 rounded-full" style={{ background: c.couleur }} /><span>{c.nom}</span><b className="ml-auto text-3xl font-[560] tracking-tight">{c.part} %</b></li>)}</ul></div></Tuile>
    </Bento></section>
    <section className="cadre section" id="documents"><TeteSection titre="Documents">À lire ici ou à télécharger en PDF.</TeteSection>
      <ul className="grid gap-2 lg:grid-cols-2">{DOCUMENTS.map(d => <li key={d.slug}><Link href={`/finances/documents/${d.slug}`} className="group flex items-center justify-between rounded-full bg-noir p-2 pl-7 text-white"><span className="leading-tight">{d.nom}<span className="block text-sm text-[#c3c9d6]">{d.detail}</span></span><Rond className="size-15! bg-white text-noir" /></Link></li>)}</ul></section>
  </>);
}
