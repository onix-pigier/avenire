'use client';
import { useState } from 'react';
import { Icone } from './ui';

/** La hauteur s'anime en CSS (`grid-template-rows`). Les réponses restent dans la page : moteurs de recherche et Ctrl+F les trouvent. */
export function Accordeon({ items }: { items: string[][] }) {
  const [ouvert, setOuvert] = useState(0);
  return <div className="grid content-start gap-2">{items.map(([q, r], i) => { const on = i === ouvert; return (
    <div key={q} className={`rounded-tuile border transition-colors ${on ? 'border-fond bg-fond' : 'border-trait'}`}>
      <h3><button type="button" id={`q-${i}`} aria-expanded={on} aria-controls={`r-${i}`} onClick={() => setOuvert(on ? -1 : i)} className="flex min-h-18 w-full items-center justify-between gap-4 rounded-tuile py-2 pl-5 pr-3 text-left text-lg font-semibold leading-snug tracking-tight text-bleu sm:pl-6 sm:text-xl">{q}<span className={`grid size-12 shrink-0 place-items-center rounded-full transition-[rotate,background-color,color] duration-200 ${on ? 'rotate-135 bg-bleu text-white' : 'bg-clair'}`}><Icone nom="plus" /></span></button></h3>
      <div id={`r-${i}`} role="region" aria-labelledby={`q-${i}`} inert={!on} className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}><div className="overflow-hidden"><p className="max-w-[80ch] pb-6 pl-5 pr-5 text-gris sm:pl-6 sm:pr-16">{r}</p></div></div>
    </div>); })}</div>;
}
