'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { BRANCHES, enFr, unite } from '@/content/site';
import { Scene } from './Scene';
import { Bouton, Icone } from './ui';

gsap.registerPlugin(useGSAP);

export function Hero() {
  const racine = useRef<HTMLElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-plan=navire]', { x: -160, duration: 1.8, ease: 'power3.out' });
      gsap.to('[data-plan=houle]', { y: 5, duration: 3.6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    });
  }, { scope: racine });

  return (
    <section ref={racine} className="cadre grid items-center gap-7 pt-24 lg:grid-cols-[1.02fr_1fr] lg:gap-12 lg:pt-28">
      <div>
        <h1 className="t-page text-bleu">Première compagnie de réassurance à capitaux privés de la zone CIMA</h1>
        <p className="mt-4 max-w-[54ch] text-lg leading-relaxed text-gris">AVENI-RE est le réassureur des compagnies d’assurance. Nous prenons en charge une partie de leurs risques, en facultative ou en traité, en Afrique, au Moyen-Orient et en Asie.</p>
        <div className="mt-6 flex flex-wrap gap-3"><Bouton href="/contact" ton="principal">Soumettre un risque</Bouton><Bouton href="/souscription" className="text-bleu">Voir nos capacités</Bouton></div>
      </div>
      <div className="relative h-72 overflow-hidden rounded-panneau bg-clair sm:h-84 lg:h-105"><Scene /><CarteCapacite /></div>
    </section>
  );
}

/** Carte en L : deux blocs blancs et un raccord concave. */
function CarteCapacite() {
  const [i, setI] = useState(0), b = BRANCHES[i];
  return (
    <div className="absolute bottom-3 right-3 w-62 drop-shadow-[0_10px_20px_#071d4933] lg:bottom-5 lg:right-5">
      <Link href={`/souscription/${b.slug}`} className="group block rounded-2xl rounded-br-none bg-white p-4">
        <span aria-live="polite"><span className="flex items-center justify-between gap-2 font-semibold text-bleu">{b.nom}<Icone nom="avance" className="size-5 text-orange transition-transform group-hover:translate-x-1" /></span>
          <span className="mt-1 block h-10 overflow-hidden"><AnimatePresence mode="popLayout" initial={false}><motion.span key={i} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }} transition={{ duration: .22 }} className="block whitespace-nowrap text-[32px] font-semibold leading-10 tracking-tight">{enFr(b.montant)} <span className="text-base tracking-normal">{unite(b.montant)} FCFA</span></motion.span></AnimatePresence></span></span>
        <span className="text-sm text-gris">Capacité disponible</span>
      </Link>
      <div role="group" aria-label="Choisir une branche" className="relative -mt-px ml-9 flex justify-end gap-1 rounded-b-2xl bg-white px-2.5 pb-2.5">
        <svg viewBox="0 0 32 32" aria-hidden className="absolute right-[calc(100%-1px)] top-0 size-4 rotate-180 fill-white"><path d="M0 0v32h32A32 32 0 0 1 0 0z" /></svg>
        {BRANCHES.slice(0, 4).map((x, k) => <button key={x.slug} type="button" aria-pressed={k === i} aria-label={x.nom} onClick={() => setI(k)} className={`grid size-11 place-items-center rounded-full transition-colors ${k === i ? 'bg-bleu text-white' : 'text-bleu hover:bg-clair'}`}><Icone nom={x.icone} className="size-5" /></button>)}
      </div>
    </div>
  );
}
