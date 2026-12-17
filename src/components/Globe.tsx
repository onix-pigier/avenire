'use client';
import * as m from 'motion/react-m';
import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BUREAUX } from '@/content/site';
import { useLangue } from '@/i18n/Contexte';

// Three.js (136 Ko) n'arrive que si le visiteur approche du globe. Avant, et si l'appareil est trop léger, une affiche de 40 Ko.
const Globe3D = dynamic(() => import('./Globe3D'), { ssr: false });
type Appareil = Navigator & { connection?: { saveData?: boolean; effectiveType?: string }; deviceMemory?: number };
const leger = () => { const n = navigator as Appareil; return !!n.connection?.saveData || /2g/.test(n.connection?.effectiveType ?? '') || (n.deviceMemory ?? 8) <= 2; };

export function Globe({ titre, texte }: { titre: string; texte: string }) {
  const { t } = useLangue(), g = t.globe, [i, setI] = useState(0), b = BUREAUX[i];
  const scene = useRef<HTMLDivElement>(null), [en3d, setEn3d] = useState(false), [pret, setPret] = useState(false), arrive = useCallback(() => setPret(true), []);
  useEffect(() => {
    if (leger()) return;
    const oeil = new IntersectionObserver(([e]) => { if (e.isIntersecting) { oeil.disconnect(); ('requestIdleCallback' in window ? requestIdleCallback : setTimeout)(() => setEn3d(true)); } }, { rootMargin: '250px' });
    oeil.observe(scene.current!); return () => oeil.disconnect();
  }, []);
  return (
    <div className="sombre grid overflow-hidden rounded-panneau bg-nuit lg:grid-cols-[1fr_1.25fr]">
      <div className="relative z-1 flex flex-col p-5 pb-0 sm:p-8 sm:pb-0 lg:p-14 lg:pr-0">
        <h2 className="t-1">{titre}</h2><p className="mt-4 max-w-[40ch] text-lg leading-snug text-brume">{texte}</p>
        <div role="group" aria-label={g.bureaux} className="mt-7 grid grid-cols-4 gap-1 rounded-full bg-bleu p-1.5 sm:max-w-120">{BUREAUX.map((x, k) => <button key={x.ville} type="button" aria-pressed={k === i} onClick={() => setI(k)} className={`relative h-11 rounded-full text-[15px] font-medium transition-colors focus-visible:-outline-offset-3 sm:text-base ${k === i ? 'text-bleu' : 'hover:bg-cobalt'}`}>{k === i && <m.span layoutId="bureau" className="absolute inset-0 rounded-full bg-white" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}<span className="relative">{x.ville}</span></button>)}</div>
        <div aria-live="polite" className="mt-6 min-h-34"><p className="t-2">{b.ville}, {g.roles[b.role]}</p><p className="mt-2 max-w-[42ch] text-brume">{b.adresse}</p>{b.responsable && <p className="mt-1.5">{b.responsable}</p>}</div>
        <p className="mt-auto flex flex-wrap gap-x-5 gap-y-1 pt-5 text-[15px] text-brume">{[['bg-orange', g.cima], ['bg-ciel', g.couverture]].map(([c, n]) => <span key={n} className="flex items-center gap-2"><i className={`size-3 rounded-full ${c}`} />{n}</span>)}{pret && <span className="hidden lg:inline">{g.aide}</span>}</p>
      </div>
      <div ref={scene} className="relative aspect-square w-full overflow-hidden sm:aspect-[4/3] lg:aspect-auto lg:h-[640px]">
        {/* Affiche : même taille et même cadrage que le globe, donc rien ne bouge quand la 3D prend le relais. */}
        <img src="/globe/affiche.webp" alt={g.image} width={1063} height={900} loading="lazy" decoding="async" className={`absolute left-1/2 top-0 h-full w-auto max-w-none -translate-x-1/2 transition-opacity duration-300 ${pret ? 'opacity-0' : ''}`} />
        {en3d && <Globe3D actif={i} choisir={setI} pret={arrive} />}
      </div>
    </div>
  );
}
