'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { BRANCHES, enFr, unite } from '@/content/site';
import { Scene } from './Scene';
import { Bouton, Icone } from './ui';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Hero() {
  const racine = useRef<HTMLElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const p = (s: string) => `[data-plan=${s}]`;
      // Entrée : le soleil monte, le navire arrive au port
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from(p('soleil'), { attr: { cy: 900 }, duration: 1.6 }, 0)
        .from(p('navire'), { x: -520, duration: 2.2, ease: 'power2.out' }, 0)
        .from('[data-ligne]', { yPercent: 110, duration: 1, stagger: .12, ease: 'power4.out' }, .1)
        .from('[data-carte]', { x: 60, autoAlpha: 0, duration: .9 }, .6);
      gsap.to(p('houle'), { y: 6, rotation: .5, transformOrigin: '50% 100%', duration: 3.4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      gsap.to(p('vague'), { x: 120, duration: 9, repeat: -1, ease: 'none' });
      // Défilement : chaque plan a sa vitesse
      const defile = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: racine.current, start: 'top top', end: 'bottom top', scrub: true } });
      ([['nuages', -40], ['loin', 24], ['pont', 34], ['pres', 50]] as const).forEach(([s, y]) => defile.to(p(s), { y }, 0));
      defile.to('[data-titre]', { yPercent: 30 }, 0);
    });
  }, { scope: racine });

  return (
    <section ref={racine} className="relative mx-2 mt-2 sm:mx-3">
      <div className="relative h-[min(640px,55svh)] min-h-105 overflow-hidden rounded-panneau bg-vif text-white lg:h-[calc(100svh-48px)] lg:max-h-240 lg:min-h-170">
        <Scene />
        <h1 data-titre className="t-geant relative px-5.5 pt-29 text-[clamp(50px,14vw,96px)] lg:px-11 lg:pt-33 lg:text-[clamp(90px,9.6vw,156px)]">
          {['Le réassureur', 'de proximité'].map(l => <span key={l} className="-mb-[.22em] block overflow-hidden pb-[.22em] pt-[.06em]"><span data-ligne className="block">{l}</span></span>)}
        </h1>
      </div>
      <div className="grid gap-5.5 px-3.5 pb-2 pt-6 lg:absolute lg:bottom-0 lg:left-0 lg:z-2 lg:w-110 lg:rounded-tr-panneau lg:bg-white lg:pb-2.5 lg:pl-6.5 lg:pr-7.5 lg:pt-7">
        {['bottom-[calc(100%-1px)] left-0', 'bottom-0 left-[calc(100%-1px)]'].map(c => <svg key={c} viewBox="0 0 32 32" aria-hidden className={`absolute hidden size-8 fill-white lg:block ${c}`}><path d="M0 0v32h32A32 32 0 0 1 0 0z" /></svg>)}
        <p className="max-w-[31ch] text-xl leading-[1.35] tracking-tight">Première compagnie de réassurance à capitaux privés de la zone CIMA. L’Afrique, le Moyen-Orient et l’Asie, depuis Abidjan.</p>
        <Bouton href="/contact">Soumettre un risque</Bouton>
      </div>
      <CarteCapacite />
    </section>
  );
}

/** Carte en L : deux blocs blancs et un raccord concave. */
function CarteCapacite() {
  const [i, setI] = useState(0), b = BRANCHES[i];
  return (
    <div data-carte className="mt-4 drop-shadow-[0_16px_26px_#071d492e] lg:absolute lg:bottom-7 lg:right-26 lg:z-2 lg:mt-0 lg:w-95">
      <div className="relative rounded-tuile rounded-br-none bg-white p-6 lg:p-7">
        <Link href={`/souscription/${b.slug}`} aria-label={`${b.nom} : voir la capacité`} className="absolute right-4 top-4 grid size-13 place-items-center rounded-full bg-clair transition hover:rotate-45 hover:bg-orange"><Icone nom="fleche" /></Link>
        <div aria-live="polite">
          <h2 className="pr-16 text-[22px] font-[560] tracking-tight">{b.nom}</h2>
          <div className="mt-3 h-20 overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.p key={i} initial={{ y: 70, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -70, opacity: 0 }} transition={{ type: 'spring', stiffness: 320, damping: 30 }} className="whitespace-nowrap text-[68px] font-[560] leading-[1.15] tracking-[-.06em]">{enFr(b.montant)} <span className="text-lg tracking-tight">{unite(b.montant)} FCFA</span></motion.p>
            </AnimatePresence>
          </div>
        </div>
        <p className="text-base text-gris">Capacité disponible</p>
      </div>
      <div role="group" aria-label="Choisir une branche" className="relative -mt-px ml-21 flex justify-end gap-2 rounded-b-tuile bg-white px-4 pb-4 lg:ml-32">
        <svg viewBox="0 0 32 32" aria-hidden className="absolute right-[calc(100%-1px)] top-0 size-8 rotate-180 fill-white"><path d="M0 0v32h32A32 32 0 0 1 0 0z" /></svg>
        {BRANCHES.slice(0, 4).map((x, k) => (
          <button key={x.slug} type="button" aria-pressed={k === i} aria-label={x.nom} onClick={() => setI(k)} className="relative grid size-13 place-items-center rounded-full bg-clair">
            {k === i && <motion.span layoutId="branche" className="absolute inset-0 rounded-full bg-noir" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}
            <span className={`relative ${k === i ? 'text-white' : ''}`}><Icone nom={x.icone} /></span>
          </button>))}
      </div>
    </div>
  );
}
