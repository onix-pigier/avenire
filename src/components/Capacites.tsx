'use client';
import { AnimatePresence, motion } from 'motion/react';
import { useRef, useState, type KeyboardEvent } from 'react';
import { BRANCHES, enFr, unite } from '@/content/site';
import { Bouton, Icone } from './ui';

const ressort = { type: 'spring', stiffness: 260, damping: 30 } as const;

export function Capacites() {
  const [i, setI] = useState(0), b = BRANCHES[i], onglets = useRef<(HTMLButtonElement | null)[]>([]);
  const clavier = (e: KeyboardEvent) => {
    const d = ({ ArrowRight: 1, ArrowLeft: -1 } as Record<string, number>)[e.key];
    if (!d) return;
    e.preventDefault(); const k = (i + d + BRANCHES.length) % BRANCHES.length; setI(k); onglets.current[k]?.focus();
  };
  return (
    <div className="overflow-hidden rounded-panneau bg-bleu text-white">
      <div role="tablist" aria-label="Branches" onKeyDown={clavier} className="sans-barre flex gap-2 overflow-x-auto p-3">
        {BRANCHES.map((x, k) => (
          <button key={x.slug} ref={el => { onglets.current[k] = el; }} id={`o-${x.slug}`} role="tab" type="button" aria-selected={k === i} aria-controls="volet" tabIndex={k === i ? 0 : -1} onClick={() => setI(k)} className={`relative flex h-13.5 shrink-0 items-center rounded-full bg-cobalt pl-4.5 pr-5.5 text-base font-[520] focus-visible:-outline-offset-3 ${k === i ? 'text-noir' : 'hover:bg-[#2a58ad]'}`}>
            {k === i && <motion.span layoutId="onglet" transition={ressort} className="absolute inset-0 rounded-full bg-white" />}<span className="relative flex items-center gap-2.5"><Icone nom={x.icone} />{x.nom}</span>
          </button>))}
      </div>
      <div id="volet" role="tabpanel" aria-labelledby={`o-${b.slug}`} className="grid gap-9 px-6 pb-9 pt-8 lg:min-h-105 lg:grid-cols-[1.35fr_1fr] lg:items-end lg:px-11 lg:pb-11 lg:pt-10">
        <div>
          <div className="overflow-hidden pb-[2vw]"><AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={i} initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={ressort} className="text-[clamp(88px,21vw,280px)] font-[560] leading-[.9] tracking-[-.075em]">{enFr(b.montant)}</motion.div>
          </AnimatePresence></div>
          <p className="text-[clamp(19px,2vw,26px)] tracking-tight text-[#cfdcf6]">{unite(b.montant)} de francs CFA en {b.nom.toLowerCase()}</p>
        </div>
        <div>
          <ul className="grid gap-2">{b.garanties.map((g, k) => <motion.li key={g} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ ...ressort, delay: k * .05 }} className="rounded-[20px] bg-cobalt px-5 py-3.5 leading-snug">{g}</motion.li>)}</ul>
          <Bouton href={`/souscription/${b.slug}`} ton="blanc" className="mt-5">Voir la branche</Bouton>
        </div>
      </div>
    </div>
  );
}
