'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { COMPTES } from '@/content/site';
import { useLangue } from '@/i18n/Contexte';
import { nombre } from '@/i18n/langue';
import type { Dico } from '@/i18n/fr';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Barres({ noms, unite }: { noms: Dico['finances']['comptes']; unite: string }) {
  const { l } = useLangue(), ref = useRef<HTMLDivElement>(null);
  useGSAP(() => { gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => { gsap.from('[data-barre]', { scaleX: 0, transformOrigin: '0 50%', duration: 1.1, stagger: .06, ease: 'power3.out', scrollTrigger: { trigger: ref.current, start: 'top 80%' } }); }); }, { scope: ref });
  return (
    <div ref={ref} className="mt-7 flex flex-1 flex-col justify-between gap-4">
      {COMPTES.map(({ cle, a2023, a2024 }) => { const m = Math.max(a2023, a2024), e = (a2024 / a2023 - 1) * 100, p = Math.abs(e).toLocaleString(l === 'fr' ? 'fr-FR' : 'en-GB', { minimumFractionDigits: 1, maximumFractionDigits: 1 }); return (
        <div key={cle}><p className="mb-1.5 flex justify-between gap-3"><span>{noms[cle]}</span><b className="font-semibold tabular-nums">{nombre(l, a2024)} ({e > 0 ? '+' : '−'}{p}{l === 'fr' ? ' ' : ''}%)</b></p>
          <div className="grid gap-1"><i data-barre className="h-2.5 rounded-full bg-ciel" style={{ width: `${a2023 / m * 100}%` }} /><i data-barre className="h-2.5 rounded-full bg-orange" style={{ width: `${a2024 / m * 100}%` }} /></div></div>); })}
      <p className="flex flex-wrap gap-5">{[['2023', 'bg-ciel'], ['2024', 'bg-orange']].map(([a, c]) => <span key={a} className="flex items-center gap-2"><i className={`size-3 rounded-full ${c}`} />{a}</span>)}<span className="ml-auto text-brume">{unite}</span></p>
    </div>
  );
}
