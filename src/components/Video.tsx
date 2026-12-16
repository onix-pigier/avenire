'use client';
import { useState } from 'react';
import { Icone } from './ui';

/** La vidéo ne charge YouTube (sans cookie) qu'au clic. */
export function Video({ id, titre, className = '' }: { id: string; titre: string; className?: string }) {
  const [joue, setJoue] = useState(false);
  return (
    <div className={`relative min-h-48 overflow-hidden rounded-tuile bg-bleu text-white ${className}`}>
      {joue ? <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={titre} allow="autoplay; encrypted-media; fullscreen" className="absolute inset-0 size-full" />
        : <button type="button" onClick={() => setJoue(true)} aria-label={`Lire la vidéo : ${titre}`} className="group absolute inset-0 text-left">
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <span className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-full bg-white p-1.5 pr-4 text-[15px] font-medium leading-tight text-encre"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-orange text-nuit"><svg viewBox="0 0 24 24" aria-hidden className="size-5 fill-current"><path d="M8 5v14l11-7z" /></svg></span>{titre}</span></button>}
    </div>
  );
}
