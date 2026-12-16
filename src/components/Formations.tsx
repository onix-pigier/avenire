'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { useRef, useState } from 'react';
import { FORMATIONS } from '@/content/site';

gsap.registerPlugin(ScrollTrigger, useGSAP);
const TYPES = ['Toutes', ...new Set(FORMATIONS.map(f => f.type))];
const FONDS = ['bg-clair', 'bg-peche', 'bg-noir text-white', 'bg-orange'];

/** `defile` : sur grand écran, la section se fige et le rail avance avec le défilement vertical. */
export function Formations({ defile = false }: { defile?: boolean }) {
  const [type, setType] = useState('Toutes'), section = useRef<HTMLElement>(null), rail = useRef<HTMLDivElement>(null);
  const liste = FORMATIONS.filter(f => type === 'Toutes' || f.type === type);

  useGSAP(() => {
    if (!defile) return;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1120px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)', () => {
      const r = rail.current!, course = () => Math.max(0, r.scrollWidth - innerWidth);
      if (course() < 80) return;
      r.scrollLeft = 0;
      gsap.to(r, { x: () => -course(), ease: 'none', scrollTrigger: { trigger: section.current, start: 'center center', end: () => `+=${course()}`, pin: true, scrub: .6, invalidateOnRefresh: true } });
      r.style.overflow = 'visible';
      return () => { r.style.overflow = ''; };
    });
  }, { scope: section, dependencies: [type, defile], revertOnUpdate: true });

  return (
    <div><section ref={section} className="overflow-x-clip py-[clamp(32px,4vw,64px)]">
      <div className="cadre"><div className="mb-7 grid gap-5 px-2 lg:mb-12 lg:grid-cols-[1.7fr_1fr] lg:items-end lg:px-7"><h2 className="t-1">Former ceux qui souscrivent</h2>
        <div role="group" aria-label="Filtrer les formations" className="flex flex-wrap gap-1.5">{TYPES.map(t => <button key={t} type="button" aria-pressed={t === type} onClick={() => setType(t)} className={`h-12 rounded-full px-5 text-base ${t === type ? 'bg-noir text-white' : 'shadow-[inset_0_0_0_1.5px_#b5bfd2] hover:bg-clair'}`}>{t}</button>)}</div></div></div>
      <div ref={rail} tabIndex={0} aria-label="Formations" className="cadre sans-barre flex gap-2 overflow-x-auto sm:gap-3">
        <AnimatePresence initial={false}>{liste.map(f => (
          <motion.article key={f.titre} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className={`relative flex h-85 w-[min(310px,80vw)] shrink-0 flex-col rounded-tuile p-6 before:absolute before:-left-3.5 before:bottom-23.5 before:size-7 before:rounded-full before:bg-white after:absolute after:-right-3.5 after:bottom-23.5 after:size-7 after:rounded-full after:bg-white ${FONDS[FORMATIONS.indexOf(f) % 4]}`}>
            <span>{f.type}</span><h3 className="t-2 mt-3.5 text-[27px]">{f.titre}</h3><p className="mt-auto h-19.5 border-t-2 border-dashed border-current pt-3.5 text-base leading-snug">{f.animateur}<br />{f.lieu}</p>
          </motion.article>))}</AnimatePresence>
      </div>
    </section></div>
  );
}
