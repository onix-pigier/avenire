'use client';
import { motion } from 'motion/react';
import dynamic from 'next/dynamic';
import { useState } from 'react';
import { BUREAUX } from '@/content/site';

// Three.js n'est chargé que sur les pages qui montrent le globe.
const Globe3D = dynamic(() => import('./Globe3D'), { ssr: false });

export function Globe() {
  const [i, setI] = useState(0), b = BUREAUX[i];
  return (
    <div className="grid overflow-hidden rounded-panneau bg-fond lg:grid-cols-[1fr_1.1fr]">
      <div className="flex flex-col p-5 lg:p-9">
        <h2 className="t-1 text-bleu">Quatre bureaux au plus près des marchés</h2>
        <p className="mt-2 max-w-[48ch] text-gris">AVENI-RE couvre l’ensemble de l’Afrique, le Moyen-Orient et l’Asie.</p>
        <div role="group" aria-label="Bureaux" className="mt-5 flex gap-1 rounded-full bg-white p-1">{BUREAUX.map((x, k) => <button key={x.ville} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`relative h-11 flex-1 rounded-full text-[15px] font-medium transition-colors ${k === i ? 'text-white' : 'hover:bg-clair'}`}>{k === i && <motion.span layoutId="bureau" className="absolute inset-0 rounded-full bg-bleu" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}<span className="relative">{x.ville}</span></button>)}</div>
        <div aria-live="polite" className="mt-5 min-h-34"><p className="t-2 text-bleu">{b.ville}, {b.role.toLowerCase()}</p><p className="mt-1.5 max-w-[46ch] text-gris">{b.adresse}</p>{b.responsable && <p className="mt-1.5">{b.responsable}</p>}</div>
        <p className="mt-auto flex flex-wrap gap-x-5 gap-y-1 pt-4 text-sm text-gris">{[['bg-orange', 'Zone CIMA'], ['bg-ciel', 'Zone de couverture']].map(([c, n]) => <span key={n} className="flex items-center gap-2"><i className={`size-2.5 rounded-full ${c}`} />{n}</span>)}</p>
      </div>
      <div className="relative h-80 lg:h-100"><div className="absolute left-1/2 top-1/2 aspect-square h-[104%] -translate-x-1/2 -translate-y-1/2"><Globe3D actif={i} choisir={setI} /></div></div>
    </div>
  );
}
