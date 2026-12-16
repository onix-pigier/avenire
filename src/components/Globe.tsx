'use client';
import dynamic from 'next/dynamic';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { BUREAUX } from '@/content/site';
import { Encoche } from './ui';

// Three.js n'est chargé que sur les pages qui montrent le globe.
const Globe3D = dynamic(() => import('./Globe3D'), { ssr: false });

export function Globe() {
  const [i, setI] = useState(0), b = BUREAUX[i];
  return (
    <div className="relative min-h-205 overflow-hidden rounded-tuile bg-vif text-white lg:min-h-180">
      <h2 className="t-1 pointer-events-none relative z-1 max-w-[9em] p-6 text-[clamp(34px,4.6vw,64px)] lg:p-11">Quatre bureaux au plus près des marchés</h2>
      <div className="absolute left-1/2 top-40 size-[min(460px,112vw)] -translate-x-1/2 lg:left-auto lg:right-[3%] lg:top-1/2 lg:size-[min(700px,56vw)] lg:-translate-y-1/2 lg:translate-x-0"><Globe3D actif={i} choisir={setI} /></div>
      <Encoche coin="bas-gauche" className="w-[min(400px,82vw)]">
        <div role="group" aria-label="Bureaux" className="mb-2 flex gap-1.25 text-noir">{BUREAUX.map((x, k) => <button key={x.ville} type="button" aria-pressed={k === i} onClick={() => setI(k)} className="relative h-11.5 flex-1 rounded-full bg-clair text-[15px] font-[520]">{k === i && <motion.span layoutId="bureau" className="absolute inset-0 rounded-full bg-orange" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}<span className="relative">{x.ville}</span></button>)}</div>
        <div aria-live="polite" className="min-h-52 overflow-hidden rounded-tuile bg-noir p-6"><AnimatePresence mode="wait" initial={false}><motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .18 }}>
          <p className="t-2">{b.ville}</p><p className="mt-2 text-base text-[#c3c9d6]">{b.role}. {b.adresse}</p>{b.responsable && <p className="mt-2 text-base">{b.responsable}</p>}
        </motion.div></AnimatePresence></div>
      </Encoche>
    </div>
  );
}
