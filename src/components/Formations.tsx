'use client';
import { useRef, useState } from 'react';
import { FORMATIONS } from '@/content/site';
import { Icone, TeteSection } from './ui';

const TYPES = ['Toutes', ...new Set(FORMATIONS.map(f => f.type))];

export function Formations() {
  const [type, setType] = useState('Toutes'), rail = useRef<HTMLUListElement>(null);
  const glisser = (s: number) => rail.current?.scrollBy({ left: s * rail.current.clientWidth * .8, behavior: 'smooth' });
  return (
    <section>
      <TeteSection titre="Nos formations" action={
        <div className="flex flex-wrap items-center gap-2">
          <div role="group" aria-label="Filtrer les formations" className="flex flex-wrap gap-1 rounded-full bg-fond p-1">{TYPES.map(t => <button key={t} type="button" aria-pressed={t === type} onClick={() => { setType(t); rail.current?.scrollTo({ left: 0 }); }} className={`h-11 rounded-full px-3.5 text-[15px] transition-colors sm:px-4 ${t === type ? 'bg-bleu text-white' : 'hover:bg-clair'}`}>{t}</button>)}</div>
          {[[-1, 'Formations précédentes'], [1, 'Formations suivantes']].map(([s, n]) => <button key={n} type="button" aria-label={String(n)} onClick={() => glisser(Number(s))} className="hidden size-11 place-items-center rounded-full border border-trait text-bleu transition-colors hover:border-bleu hover:bg-bleu hover:text-white lg:grid"><Icone nom="avance" className={`size-5 ${s === -1 ? 'rotate-180' : ''}`} /></button>)}
        </div>}>Webinaires, séminaires et ateliers animés par nos équipes et nos partenaires.</TeteSection>
      <ul ref={rail} tabIndex={0} aria-label="Formations" className="sans-barre flex snap-x gap-3 overflow-x-auto">
        {FORMATIONS.filter(f => type === 'Toutes' || f.type === type).map(f => (
          <li key={f.titre} className="flex min-h-40 w-[min(264px,76vw)] shrink-0 snap-start flex-col rounded-tuile border border-trait p-5"><span className="text-sm text-gris">{f.type}</span><h3 className="t-2 mt-1 text-bleu">{f.titre}</h3><p className="mt-auto pt-4 text-[15px] leading-snug text-gris">{f.animateur}<br />{f.lieu}</p></li>))}
      </ul>
    </section>
  );
}
