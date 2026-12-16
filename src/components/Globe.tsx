'use client';
import { motion } from 'motion/react';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { BUREAUX } from '@/content/site';
import { useLangue } from '@/i18n/Contexte';

const Attente = () => <div className="grid size-full place-items-center"><div className="grid size-[78%] animate-attente place-items-center rounded-full bg-cobalt" /></div>;
// Three.js n'est chargé que sur les pages qui montrent le globe.
const Globe3D = dynamic(() => import('./Globe3D'), { ssr: false, loading: Attente });

export function Globe({ titre, texte }: { titre: string; texte: string }) {
  const { t } = useLangue(), g = t.globe, [i, setI] = useState(0), b = BUREAUX[i];
  return (
    <div className="sombre grid overflow-hidden rounded-panneau bg-nuit lg:grid-cols-[1fr_1.25fr]">
      <div className="relative z-1 flex flex-col p-6 pb-0 lg:p-14 lg:pr-0">
        <h2 className="t-1">{titre}</h2><p className="mt-4 max-w-[40ch] text-lg leading-snug text-brume">{texte}</p>
        <div role="group" aria-label={g.bureaux} className="mt-7 grid grid-cols-4 gap-1 rounded-full bg-bleu p-1.5 sm:max-w-120">{BUREAUX.map((x, k) => <button key={x.ville} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`relative h-11 rounded-full text-base font-medium transition-colors focus-visible:-outline-offset-3 ${k === i ? 'text-bleu' : 'hover:bg-cobalt'}`}>{k === i && <motion.span layoutId="bureau" className="absolute inset-0 rounded-full bg-white" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}<span className="relative">{x.ville}</span></button>)}</div>
        <div aria-live="polite" className="mt-6 min-h-34"><p className="t-2">{b.ville}, {g.roles[b.role]}</p><p className="mt-2 max-w-[42ch] text-brume">{b.adresse}</p>{b.responsable && <p className="mt-1.5">{b.responsable}</p>}</div>
        <p className="mt-auto flex flex-wrap gap-x-5 gap-y-1 pt-5 text-[15px] text-brume">{[['bg-orange', g.cima], ['bg-ciel', g.couverture]].map(([c, n]) => <span key={n} className="flex items-center gap-2"><i className={`size-3 rounded-full ${c}`} />{n}</span>)}<span className="hidden lg:inline">{g.aide}</span></p>
      </div>
      <div className="relative aspect-square max-h-[640px] w-full lg:aspect-auto lg:h-[640px]"><Globe3D actif={i} choisir={setI} description={g.image} /></div>
    </div>
  );
}
