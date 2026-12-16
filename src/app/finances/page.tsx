import type { Metadata } from 'next';
import Link from 'next/link';
import { Anneau } from '@/components/Anneau';
import { Barres } from '@/components/Barres';
import { Bento, Bouton, Icone, TetePage, TeteSection, Tuile } from '@/components/ui';
import { CAPITAL, DOCUMENTS, NOTATION } from '@/content/site';

export const metadata: Metadata = { title: 'Finances', description: 'Chiffres clés, notation Bloomfield, actionnariat et états financiers.' };

export default function Finances() {
  return (<>
    <TetePage icone="barres" titre="Informations financières" intro="19,8 milliards de francs CFA de primes émises en 2024, pour un bilan de 61,3 milliards." action={<Bouton href="#documents">Voir les documents</Bouton>} />
    <section className="cadre section"><Bento>
      <Tuile fond="bleu" titre="2024 comparé à 2023" className="sm:col-span-6 lg:col-span-7"><Barres /></Tuile>
      <Tuile titre="Notation Bloomfield" texte={`Perspective ${NOTATION.perspective}. ${NOTATION.validite}`} className="sm:col-span-6 lg:col-span-5"><dl className="mt-auto grid grid-cols-2 gap-3 pt-5">{[[NOTATION.long, 'Long terme'], [NOTATION.court, 'Court terme']].map(([n, t]) => <div key={t} className="flex flex-col-reverse rounded-xl bg-white p-4"><dt className="mt-1 text-gris">{t}</dt><dd className="t-num text-bleu">{n}</dd></div>)}</dl></Tuile>
      <Tuile fond="blanc" titre="Actionnariat" texte="17 549 710 000 FCFA de capital entièrement libéré. Objectif : 22 milliards à l’horizon 2029." className="sm:col-span-6 lg:col-span-12"><div className="mt-5 grid items-center gap-6 sm:grid-cols-[150px_1fr] lg:gap-10"><Anneau className="w-37.5 max-sm:mx-auto" /><ul className="grid gap-x-8 sm:grid-cols-2">{CAPITAL.map(c => <li key={c.nom} className="flex items-center gap-3 border-b border-trait py-3"><i className="size-3 rounded-full" style={{ background: c.couleur }} /><span>{c.nom}</span><b className="ml-auto text-xl font-semibold text-bleu">{c.part} %</b></li>)}</ul></div></Tuile>
    </Bento></section>
    <section className="cadre section" id="documents"><TeteSection titre="Documents">À lire ici ou à télécharger en PDF.</TeteSection>
      <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{DOCUMENTS.map(d => <li key={d.slug}><Link href={`/finances/documents/${d.slug}`} className="group flex h-full items-center justify-between gap-3 rounded-tuile border border-trait px-5 py-3.5 transition-colors hover:border-bleu hover:bg-fond"><span className="leading-tight"><b className="font-semibold text-bleu">{d.nom}</b><span className="mt-0.5 block text-sm text-gris">{d.detail}</span></span><Icone nom="avance" className="size-5 text-orange transition-transform group-hover:translate-x-1" /></Link></li>)}</ul></section>
  </>);
}
