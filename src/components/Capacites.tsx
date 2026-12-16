'use client';
import { AnimatePresence, motion } from 'motion/react';
import { useRef, useState, type KeyboardEvent } from 'react';
import { BRANCHES, enFr, unite } from '@/content/site';
import { Bouton, Icone } from './ui';

export function Capacites() {
  const [i, setI] = useState(0), b = BRANCHES[i], onglets = useRef<(HTMLButtonElement | null)[]>([]);
  const clavier = (e: KeyboardEvent) => {
    const d = ({ ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 } as Record<string, number>)[e.key];
    if (!d) return;
    e.preventDefault(); const k = (i + d + BRANCHES.length) % BRANCHES.length; setI(k); onglets.current[k]?.focus();
  };
  return (
    <div className="grid gap-3 lg:grid-cols-[320px_1fr]">
      <div role="tablist" aria-label="Branches" onKeyDown={clavier} className="sans-barre flex gap-1 overflow-x-auto rounded-tuile bg-fond p-2 lg:flex-col">
        {BRANCHES.map((x, k) => (
          <button key={x.slug} ref={el => { onglets.current[k] = el; }} id={`o-${x.slug}`} role="tab" type="button" aria-selected={k === i} aria-controls="volet" tabIndex={k === i ? 0 : -1} onClick={() => setI(k)} className={`relative flex h-11.5 shrink-0 items-center rounded-xl px-3.5 font-medium transition-colors focus-visible:-outline-offset-3 ${k === i ? 'text-white' : 'hover:bg-clair'}`}>
            {k === i && <motion.span layoutId="onglet" transition={{ type: 'spring', stiffness: 400, damping: 36 }} className="absolute inset-0 rounded-xl bg-bleu" />}<span className="relative flex items-center gap-2.5"><Icone nom={x.icone} className="size-5" />{x.nom}</span><span className={`relative ml-auto hidden pl-3 text-[15px] lg:block ${k === i ? '' : 'text-gris'}`}>{enFr(x.montant)} Md</span>
          </button>))}
      </div>
      <div id="volet" role="tabpanel" aria-labelledby={`o-${b.slug}`} className="grid content-center gap-6 rounded-tuile border border-trait p-5 sm:grid-cols-[auto_1fr] sm:gap-10 lg:p-8">
        <div className="sm:min-w-52"><p className="text-gris">Capacité disponible</p>
          <AnimatePresence mode="wait" initial={false}><motion.p key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .15 }} className="mt-1 text-[64px] font-semibold leading-none tracking-[-.05em] text-bleu">{enFr(b.montant)}</motion.p></AnimatePresence>
          <p className="mt-2 font-medium">{unite(b.montant)} de francs CFA</p></div>
        <div><h3 className="t-2 text-bleu">{b.slug === 'responsabilite-civile' ? 'Modes d’acceptation' : 'Garanties'}</h3><ul className="mt-3 grid gap-2">{b.garanties.map(g => <li key={g} className="flex gap-3 leading-snug"><i aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-orange" />{g}</li>)}</ul>
          <Bouton href={`/souscription/${b.slug}`} ton="lien" className="mt-4 text-bleu">Détail de la branche</Bouton></div>
      </div>
    </div>
  );
}
