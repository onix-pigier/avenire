'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import { useRef, useState } from 'react';
import type { Branche } from '@/i18n';
import { Lien, useLangue } from '@/i18n/Contexte';
import type { Dico } from '@/i18n/fr';
import { Bouton, Icone, Photo } from './ui';

gsap.registerPlugin(ScrollTrigger, useGSAP);
const Raccord = ({ className }: { className: string }) => <svg viewBox="0 0 32 32" aria-hidden className={`absolute size-8 fill-white ${className}`}><path d="M0 0v32h32A32 32 0 0 1 0 0z" /></svg>;

export function Hero({ t, branches }: { t: Dico['accueil']; branches: Branche[] }) {
  const { t: c } = useLangue(), racine = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      // Une seule entrée orchestrée, calée sur le lever du rideau.
      const debut = document.documentElement.classList.contains('deja') ? .05 : 1.1;
      gsap.timeline({ delay: debut, defaults: { ease: 'power3.out' } })
        .from('[data-vue]', { scale: 1.14, duration: 2.2, ease: 'power2.out' }, 0)
        .from('[data-ligne]', { yPercent: 115, duration: 1.1, stagger: .1, ease: 'power4.out' }, .1)
        .from('[data-carte]', { y: 70, autoAlpha: 0, duration: 1 }, .45);
      gsap.to('[data-titre]', { yPercent: -35, ease: 'none', scrollTrigger: { trigger: racine.current, start: 'top top', end: 'bottom top', scrub: true } });
    });
  }, { scope: racine });

  return (
    <section ref={racine} className="relative px-2 pt-2 sm:px-3">
      <div className="relative h-[54svh] min-h-96 overflow-hidden rounded-panneau bg-nuit nav:h-[calc(100svh-40px)] nav:max-h-[1000px] nav:min-h-170">
        <div data-vue className="absolute inset-0"><Photo nom="port" nuit priorite parallaxe className="[&_img]:object-[34%_50%] nav:[&_img]:object-[70%_42%]" /></div>
        <h1 data-titre className="t-hero absolute bottom-7 left-5 text-white nav:bottom-[clamp(212px,26svh,284px)] nav:left-[max(20px,calc((100vw-1360px)/2-16px))]">
          {t.titre.map(x => <span key={x} className="-mb-[.2em] block overflow-hidden pb-[.2em]"><span data-ligne className="block">{x}</span></span>)}
        </h1>
      </div>
      <div className="px-2 pt-6 nav:absolute nav:bottom-0 nav:left-3 nav:w-[min(50%,690px)] nav:rounded-tr-panneau nav:bg-white nav:pb-0 nav:pl-[max(20px,calc((100vw-1360px)/2-12px))] nav:pr-9 nav:pt-8 min-[1500px]:nav:w-[46%]">
        <Raccord className="bottom-[calc(100%-1px)] left-0 hidden nav:block" /><Raccord className="bottom-0 left-[calc(100%-1px)] hidden nav:block" />
        <p className="max-w-[44ch] text-pretty text-xl leading-[1.32] tracking-[-.015em] text-encre nav:text-[21px]">{t.role}</p>
        <div className="mt-5 flex flex-wrap gap-3 text-bleu"><Bouton href="/contact" ton="principal">{c.nav.soumettre}</Bouton><Bouton href="/souscription">{t.capacites}</Bouton></div>
      </div>
      <CarteCapacite branches={branches} />
    </section>
  );
}

/** Carte en L : deux blocs blancs et un raccord concave. */
function CarteCapacite({ branches }: { branches: Branche[] }) {
  const { t } = useLangue(), [i, setI] = useState(0), b = branches[i];
  return (
    <div data-carte className="mx-auto mt-7 w-full max-w-100 drop-shadow-[0_16px_30px_#071d4938] max-nav:px-2 nav:absolute nav:bottom-7 nav:right-[max(108px,calc((100vw-1360px)/2))] nav:mt-0 nav:w-92 nav:px-0">
      <div className="relative rounded-tuile rounded-br-none bg-white p-6">
        <Lien href={`/souscription/${b.slug}`} aria-label={`${b.nom} : ${t.capacite.voir}`} className="absolute right-4 top-4 grid size-12 place-items-center rounded-full bg-clair text-bleu transition-[rotate,background-color,color] duration-300 hover:rotate-45 hover:bg-bleu hover:text-white"><Icone nom="fleche" /></Lien>
        <div aria-live="polite">
          <p className="pr-14 text-xl font-semibold tracking-tight text-bleu">{b.nom}</p>
          <div className="mt-2 h-18 overflow-hidden"><AnimatePresence mode="popLayout" initial={false}>
            <motion.p key={i} initial={{ y: 60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -60, opacity: 0 }} transition={{ type: 'spring', stiffness: 320, damping: 32 }} className="flex items-baseline gap-2 whitespace-nowrap text-[60px] font-[580] leading-[1.2] tracking-[-.055em] text-bleu">{b.montantTexte}<span className="text-[17px] tracking-tight text-encre">{b.unite} {t.capacite.devise}</span></motion.p>
          </AnimatePresence></div>
        </div>
        <p className="text-gris">{t.capacite.label}</p>
      </div>
      <div role="group" aria-label={t.capacite.choisir} className="relative -mt-px ml-14 flex justify-end gap-1 rounded-b-tuile bg-white px-3 pb-3 nav:ml-12">
        <svg viewBox="0 0 32 32" aria-hidden className="absolute right-[calc(100%-1px)] top-0 size-7 rotate-180 fill-white"><path d="M0 0v32h32A32 32 0 0 1 0 0z" /></svg>
        {branches.map((x, k) => (
          <button key={x.slug} type="button" aria-pressed={k === i} aria-label={x.nom} title={x.nom} onClick={() => setI(k)} className={`relative grid h-11 flex-1 place-items-center rounded-full transition-colors ${k === i ? 'text-white' : 'text-bleu hover:bg-clair'}`}>
            {k === i && <motion.span layoutId="branche" className="absolute inset-0 rounded-full bg-bleu" transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}<Icone nom={x.icone} className="relative size-[21px]" />
          </button>))}
      </div>
    </div>
  );
}
