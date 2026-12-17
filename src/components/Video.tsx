'use client';
import { useState } from 'react';
import type { Photo as NomPhoto } from '@/content/site';
import { useLangue } from '@/i18n/Contexte';
import { enregistrer, useChoix } from '@/lib/consentement';
import { Photo } from './ui';

/** YouTube n'est contacté qu'après l'accord du visiteur : jusque-là, la vignette vient du site. */
export function Video({ id, titre, photo, className = '' }: { id: string; titre: string; photo: NomPhoto; className?: string }) {
  const { t } = useLangue(), choix = useChoix(), [etat, setEtat] = useState<'arret' | 'demande' | 'lecture' | 'coupee'>('arret');
  const lire = () => setEtat(navigator.onLine ? 'lecture' : 'coupee');
  return (
    <div className={`relative aspect-video overflow-hidden rounded-tuile bg-nuit ${className}`}>
      {etat === 'lecture' ? <><div role="status" aria-label={t.video.chargement} className="absolute inset-0 animate-attente bg-cobalt" /><iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={titre} allow="autoplay; encrypted-media; fullscreen" className="absolute inset-0 size-full" /></>
        : etat === 'demande' ? <div className="sombre grid size-full content-center justify-items-center gap-4 p-6 text-center"><p className="max-w-[34ch] leading-snug">{t.video.consentir}</p><button type="button" autoFocus onClick={() => { enregistrer({ videos: true }); lire(); }} className="h-12 rounded-full bg-orange px-6 font-semibold text-nuit transition-colors hover:bg-white">{t.video.accepter}</button></div>
        : etat === 'coupee' ? <div role="alert" className="sombre grid size-full content-center justify-items-center gap-4 p-6 text-center"><p className="max-w-[34ch] leading-snug">{t.video.horsLigne}</p><button type="button" autoFocus onClick={lire} className="h-12 rounded-full bg-orange px-6 font-semibold text-nuit transition-colors hover:bg-white">{t.formulaire.reessayer}</button></div>
        : <button type="button" onClick={() => (choix?.videos ? lire() : setEtat('demande'))} aria-label={`${t.video.lire} : ${titre}`} className="group absolute inset-0 text-left">
          <span className="absolute inset-0 transition-transform duration-700 ease-calme group-hover:scale-105"><Photo nom={photo} tailles="(min-width:1024px) 40vw, 100vw" /></span>
          <span className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-full bg-white p-1.5 pr-5 font-medium leading-tight text-encre"><span className="grid size-12 shrink-0 place-items-center rounded-full bg-orange text-nuit transition-colors group-hover:bg-bleu group-hover:text-white"><svg viewBox="0 0 24 24" aria-hidden className="size-6 fill-current"><path d="M8 5v14l11-7z" /></svg></span>{titre}</span></button>}
    </div>
  );
}
