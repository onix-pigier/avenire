import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Demande } from '@/components/Demande';
import { Bento, Icone, TeteSection, Tuile } from '@/components/ui';
import { BUREAUX, CONTACT, INTERLOCUTEURS } from '@/content/site';

export const metadata: Metadata = { title: 'Contact', description: 'Soumettre un risque, demander une visite ou une formation.' };
const coord = 'flex h-13.5 items-center gap-2.5 rounded-full bg-noir px-5.5 font-[520] text-white';
export default function Contact() {
  return (<>
    <section className="px-2 pt-2 sm:px-3"><div className="grid gap-10 rounded-panneau bg-orange px-4 pb-4 pt-32 lg:grid-cols-[1.15fr_1fr] lg:px-11 lg:pb-11 lg:pt-36">
      <div className="flex flex-col justify-between gap-8 px-1.5 lg:px-0"><h1 className="t-geant text-[clamp(50px,8vw,124px)]">Parlons de votre risque</h1><div className="flex flex-wrap gap-2"><a href={CONTACT.telLien} className={coord}><Icone nom="tel" />{CONTACT.tel}</a><a href={`mailto:${CONTACT.email}`} className={coord}><Icone nom="bulle" />{CONTACT.email}</a></div></div>
      <Suspense fallback={<div className="min-h-160 rounded-tuile bg-white" />}><Demande /></Suspense>
    </div></section>
    <section className="cadre pt-3"><Bento>{BUREAUX.map((b, i) => <Tuile key={b.ville} fond={(['bleu', 'clair', 'peche', 'noir'] as const)[i]} titre={b.ville} texte={<>{b.role}. {b.adresse}{b.responsable && <span className="mt-2 block">{b.responsable}</span>}</>} className="min-h-65 lg:col-span-3 lg:p-7"><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${b.adresse}, ${b.ville}`)}`} target="_blank" rel="noreferrer" className="mt-auto inline-flex min-h-11 items-center self-start pt-5 font-[560] underline underline-offset-4">Itinéraire</a></Tuile>)}</Bento></section>
    <section className="cadre section"><TeteSection titre="Vos interlocuteurs">Au siège, par zone et par métier.</TeteSection><Bento>{INTERLOCUTEURS.map((p, i) => <Tuile key={p.email} fond={(['clair', 'orange', 'bleu'] as const)[i]} titre={p.domaine} texte={p.nom} className="min-h-55 lg:col-span-4"><a href={`mailto:${p.email}`} className="mt-auto inline-flex min-h-11 items-center self-start font-[560] underline underline-offset-4">{p.email}</a></Tuile>)}</Bento></section>
  </>);
}
