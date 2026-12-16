'use client';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { Icone } from './ui';

export function Accordeon({ items }: { items: string[][] }) {
  const [ouvert, setOuvert] = useState(0);
  return <div className="grid content-start gap-2 sm:gap-3">{items.map(([q, r], i) => { const on = i === ouvert; return (
    <div key={q} className={`rounded-tuile transition-colors ${on ? 'bg-clair' : 'bg-brume'}`}>
      <h3><button type="button" aria-expanded={on} aria-controls={`r-${i}`} onClick={() => setOuvert(on ? -1 : i)} className="flex min-h-20 w-full items-center justify-between gap-4 rounded-tuile py-3.5 pl-6.5 pr-3.5 text-left text-xl font-[540] leading-tight tracking-tight">{q}<motion.span animate={{ rotate: on ? 135 : 0 }} className={`grid size-13 shrink-0 place-items-center rounded-full ${on ? 'bg-noir text-white' : 'bg-white'}`}><Icone nom="plus" /></motion.span></button></h3>
      <AnimatePresence initial={false}>{on && <motion.div id={`r-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 34 }} className="overflow-hidden"><p className="pb-6.5 pl-6.5 pr-16 text-[#33415f]">{r}</p></motion.div>}</AnimatePresence>
    </div>); })}</div>;
}
