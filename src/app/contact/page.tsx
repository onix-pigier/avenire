import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Demande } from '@/components/Demande';
import { Bento, Icone, TeteSection, Tuile } from '@/components/ui';
import { BUREAUX, CONTACT, INTERLOCUTEURS } from '@/content/site';

export const metadata: Metadata = { title: 'Contact', description: 'Soumettre un risque, demander une visite ou une formation.' };
const coord = 'flex min-h-11 items-center gap-2.5 underline-offset-4 hover:underline';
const lien = 'mt-auto inline-flex min-h-11 items-center self-start pt-3 font-semibold text-bleu underline decoration-orange decoration-2 underline-offset-4 hover:decoration-bleu';

export default function Contact() {
  return (<>
    <section className="px-2 pt-2 sm:px-3"><div className="sombre rounded-panneau bg-bleu"><div className="mx-auto grid max-w-300 gap-7 px-3 pb-3 pt-26 lg:grid-cols-[1fr_1.15fr] lg:gap-14 lg:px-0 lg:pb-10 lg:pt-30 max-[1260px]:lg:px-8">
      <div className="px-2 lg:px-0"><h1 className="t-page">Parlons de votre risque</h1><p className="mt-3 max-w-[46ch] text-lg leading-snug text-[#d3def4]">Soumettez un risque, demandez une visite ou une formation. L’équipe concernée vous répond par e-mail.</p><div className="mt-5 grid justify-items-start font-medium"><a href={CONTACT.telLien} className={coord}><Icone nom="tel" />{CONTACT.tel}</a><a href={`mailto:${CONTACT.email}`} className={coord}><Icone nom="bulle" />{CONTACT.email}</a></div></div>
      <Suspense fallback={<div className="min-h-140 rounded-tuile bg-white" />}><Demande /></Suspense>
    </div></div></section>
    <section className="cadre section"><TeteSection titre="Vos interlocuteurs">Au siège, par zone et par métier.</TeteSection><Bento>{INTERLOCUTEURS.map(p => <Tuile key={p.email} titre={p.domaine} texte={p.nom} className="lg:col-span-4"><a href={`mailto:${p.email}`} className={lien}>{p.email}</a></Tuile>)}</Bento></section>
    <section className="cadre section"><TeteSection titre="Nos bureaux" /><Bento>{BUREAUX.map(b => <Tuile key={b.ville} fond="blanc" titre={b.ville} texte={<>{b.role}. {b.adresse}{b.responsable && <span className="mt-1.5 block text-encre">{b.responsable}</span>}</>} className="lg:col-span-3"><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${b.adresse}, ${b.ville}`)}`} target="_blank" rel="noreferrer" className={lien}>Itinéraire</a></Tuile>)}</Bento></section>
  </>);
}
