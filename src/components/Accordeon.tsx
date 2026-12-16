'use client';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { Icone } from './ui';

export function Accordeon({ items }: { items: string[][] }) {
  const [ouvert, setOuvert] = useState(0);
  return <div className="grid content-start gap-2">{items.map(([q, r], i) => { const on = i === ouvert; return (
    <div key={q} className={`rounded-tuile border transition-colors ${on ? "border-fond bg-fond" : "border-trait"}`}>
      <h3><button type="button" aria-expanded={on} aria-controls={`r-${i}`} onClick={() => setOuvert(on ? -1 : i)} className="flex min-h-18 w-full items-center justify-between gap-4 rounded-tuile py-2 pl-6 pr-3 text-left text-xl tracking-tight font-semibold leading-snug text-bleu">{q}<motion.span animate={{ rotate: on ? 135 : 0 }} className={`grid size-12 shrink-0 place-items-center rounded-full ${on ? 'bg-bleu text-white' : 'bg-clair'}`}><Icone nom="plus" /></motion.span></button></h3>
      <AnimatePresence initial={false}>{on && <motion.div id={`r-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 34 }} className="overflow-hidden"><p className="max-w-[80ch] pb-6 pl-6 pr-16 text-gris">{r}</p></motion.div>}</AnimatePresence>
    </div>); })}</div>;
}
