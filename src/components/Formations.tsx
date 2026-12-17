'use client';
import { useEffect, useRef, useState } from 'react';
import { useLangue } from '@/i18n/Contexte';
import { Bouton, Icone } from './ui';

type Types = 'webinaire' | 'seminaire' | 'atelier';
const ICONES = { webinaire: 'globe', seminaire: 'ecole', atelier: 'casque' } as const;

const Carte = ({ f }: { f: string[] }) => {
  const { t } = useLangue(), [type, titre, animateur, lieu] = f as [Types, string, string, string];
  return <li className="jour flex min-h-66 w-[min(310px,78vw)] shrink-0 snap-start flex-col rounded-tuile bg-white p-6"><span className="flex items-center justify-between font-medium text-gris">{t.formations.types[type]}<span className="grid size-11 place-items-center rounded-full bg-clair text-bleu"><Icone nom={ICONES[type]} /></span></span><h3 className="t-2 mt-7 text-bleu">{titre}</h3><p className="mt-auto pt-5 leading-snug"><span className="font-medium">{animateur}</span><br /><span className="text-gris">{lieu}</span></p></li>;
};

/** Accueil : le rail avance avec le défilement. Sans souris ou en mouvement réduit, il se fait glisser au doigt. */
export function FormationsDefile({ liste, titre, texte, bouton }: { liste: string[][]; titre: string; texte: string; bouton: string }) {
  const { t } = useLangue(), scene = useRef<HTMLDivElement>(null), rail = useRef<HTMLUListElement>(null);
  useEffect(() => {
    const grand = matchMedia('(min-width: 1024px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)'); let defaire = () => {}, fini = false;
    // GSAP ne sert qu'ici, et seulement sur grand écran : un téléphone ne le télécharge jamais.
    const poser = async () => {
      defaire(); defaire = () => {}; if (!grand.matches) return;
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]); if (fini || !grand.matches || !rail.current) return;
      gsap.registerPlugin(ScrollTrigger); const r = rail.current, course = () => r.scrollWidth - r.clientWidth;
      const ctx = gsap.context(() => { r.style.overflow = 'visible'; gsap.to(r, { x: () => -course(), ease: 'none', scrollTrigger: { trigger: scene.current, start: 'center center', end: () => `+=${course() * .75}`, pin: true, scrub: .4, invalidateOnRefresh: true, anticipatePin: 1 } }); });
      defaire = () => { ctx.revert(); r.style.overflow = ''; };
    };
    void poser(); grand.addEventListener('change', poser); return () => { fini = true; grand.removeEventListener('change', poser); defaire(); };
  }, []);
  return (
    <section ref={scene} className="px-2 sm:px-3"><div className="sombre overflow-hidden rounded-panneau bg-bleu py-10 lg:py-16">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-end justify-between gap-6 px-4 lg:px-6 min-[1400px]:px-0"><div className="max-w-[44rem]"><h2 className="t-1">{titre}</h2><p className="mt-4 max-w-[46ch] text-lg leading-snug text-brume">{texte}</p></div><Bouton href="/contact?objet=formation" ton="blanc">{bouton}</Bouton></div>
      <div className="mx-auto mt-8 max-w-[1360px] px-4 lg:mt-12 lg:px-6 min-[1400px]:px-0"><ul ref={rail} tabIndex={0} aria-label={t.formations.liste} className="sans-barre flex snap-x gap-3 overflow-x-auto max-lg:-mx-4 max-lg:scroll-px-4 max-lg:px-4 lg:snap-none">{liste.map(f => <Carte key={f[1]} f={f} />)}</ul></div>
    </div></section>
  );
}

/** Page Assistance : rail filtrable, avec flèches. */
export function Formations({ liste, titre, texte }: { liste: string[][]; titre: string; texte: string }) {
  const { t } = useLangue(), f = t.formations, [type, setType] = useState(''), rail = useRef<HTMLUListElement>(null);
  const types = ['', ...new Set(liste.map(x => x[0]))];
  const glisser = (s: number) => rail.current?.scrollBy({ left: s * rail.current.clientWidth * .8, behavior: 'smooth' });
  return (
    <div className="sombre rounded-panneau bg-bleu px-4 py-9 lg:p-14">
      <h2 className="t-1">{titre}</h2><p className="mt-4 max-w-[52ch] text-lg leading-snug text-brume">{texte}</p>
      <div className="mb-6 mt-7 flex flex-wrap items-center justify-between gap-3">
        <div role="group" aria-label={f.filtrer} className="sans-barre flex max-w-full gap-1 overflow-x-auto rounded-full bg-cobalt p-1.5">{types.map(x => <button key={x} type="button" aria-pressed={x === type} onClick={() => { setType(x); rail.current?.scrollTo({ left: 0 }); }} className={`h-11 shrink-0 rounded-full px-4 font-medium transition-colors focus-visible:-outline-offset-3 ${x === type ? 'bg-white text-bleu' : 'hover:bg-bleu'}`}>{x ? f.types[x as Types] : f.toutes}</button>)}</div>
        <div className="hidden gap-2 lg:flex">{([[-1, f.avant], [1, f.apres]] as const).map(([s, n]) => <button key={n} type="button" aria-label={n} onClick={() => glisser(s)} className="grid size-13 place-items-center rounded-full bg-white text-bleu transition-colors hover:bg-orange hover:text-nuit"><Icone nom="avance" className={s === -1 ? 'rotate-180' : ''} /></button>)}</div>
      </div>
      <ul ref={rail} tabIndex={0} aria-label={f.liste} className="sans-barre flex snap-x gap-3 overflow-x-auto rounded-tuile">{liste.filter(x => !type || x[0] === type).map(x => <Carte key={x[1]} f={x} />)}</ul>
    </div>
  );
}
