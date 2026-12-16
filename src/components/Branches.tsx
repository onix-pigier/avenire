'use client';
import { useState } from 'react';
import type { Branche } from '@/i18n';
import { useLangue } from '@/i18n/Contexte';
import { Bouton, Icone, Photo } from './ui';

/** Six volets de photos. Le volet ouvert s'élargit (grand écran) ou se déplie (mobile) et donne la capacité. */
export function Branches({ branches }: { branches: Branche[] }) {
  const { t } = useLangue(), [i, setI] = useState(0);
  return (
    <div className="flex flex-col gap-2 lg:h-[600px] lg:flex-row lg:gap-2.5">
      {branches.map((b, k) => {
        const on = k === i;
        return (
          <section key={b.slug} aria-label={b.nom} className={`group relative overflow-hidden rounded-tuile bg-nuit transition-[flex-grow,height] duration-700 ease-calme max-lg:shrink-0 lg:h-full lg:min-w-0 lg:basis-0 ${on ? 'max-lg:h-[560px] lg:grow-[7.5]' : 'max-lg:h-19 lg:grow'}`}>
            <div className={`absolute inset-y-0 left-1/2 w-full min-w-full -translate-x-1/2 transition-transform duration-700 ease-calme lg:w-[820px] ${on ? '' : 'group-hover:scale-105'}`}><Photo nom={b.photo} nuit tailles="(min-width:1024px) 820px, 100vw" /></div>
            {!on && <button type="button" aria-expanded={false} onClick={() => setI(k)} className="absolute inset-0 focus-visible:outline-white focus-visible:-outline-offset-6">
              <span className="absolute left-3 top-1/2 flex h-13 -translate-y-1/2 items-center gap-3 rounded-full bg-white pl-4 pr-5 font-semibold text-bleu transition-colors group-hover:bg-orange group-hover:text-nuit lg:bottom-5 lg:left-1/2 lg:top-auto lg:h-auto lg:w-13 lg:-translate-x-1/2 lg:translate-y-0 lg:rotate-180 lg:pb-4 lg:pl-0 lg:pr-0 lg:pt-5 lg:[writing-mode:vertical-rl]"><Icone nom={b.icone} className="size-[22px] lg:order-last lg:rotate-180" />{b.nom}</span>
            </button>}
            <div inert={!on} className={`jour absolute inset-x-2.5 bottom-2.5 rounded-[calc(var(--radius-tuile)-6px)] bg-white p-5 transition-opacity lg:left-5 lg:right-auto lg:bottom-5 lg:w-[404px] lg:p-7 ${on ? 'opacity-100 duration-300 delay-300' : 'opacity-0 duration-100'}`}>
              <h3 className="flex items-center gap-3 text-xl font-semibold tracking-tight text-bleu"><Icone nom={b.icone} />{b.nom}</h3>
              <p className="mt-3 flex items-baseline gap-2.5 whitespace-nowrap text-bleu"><span className="text-[64px] font-[580] leading-[.95] tracking-[-.055em]">{b.montantTexte}</span><span className="font-medium text-encre">{b.unite} {t.capacite.devise}</span></p>
              <ul aria-label={b.slug === 'responsabilite-civile' ? t.capacite.modes : t.capacite.garanties} className="my-5 grid gap-2 border-t border-trait pt-4">{b.garanties.map(g => <li key={g} className="flex gap-2.5 leading-snug"><Icone nom="coche" className="mt-0.5 size-[18px] stroke-[2.4] text-orange" />{g}</li>)}</ul>
              <Bouton href={`/souscription/${b.slug}`} className="text-bleu">{t.capacite.detail}</Bouton>
            </div>
          </section>);
      })}
    </div>
  );
}
