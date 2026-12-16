import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import type { NomIcone } from '@/content/site';

/* ---------- Icônes ---------- */
const TRACES: Record<NomIcone, string> = {
  fleche: 'M7 17 17 7M8 7h9v9', avance: 'M5 12h14M13 6l6 6-6 6', plus: 'M12 5v14M5 12h14',
  maison: 'M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1z',
  bouclier: 'M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6zM9 12l2 2 4-4',
  globe: 'M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  barres: 'M5 20v-7M12 20V4M19 20v-11', bulle: 'M4 5h16v12H10l-5 4v-4H4z',
  tel: 'M6 3h4l2 5-3 2c1 3 3 5 6 6l2-3 4 2v4c0 1-1 2-2 2C11 21 3 13 3 5c0-1 1-2 3-2z',
  casque: 'M3 18h18M5 18v-3a7 7 0 0 1 14 0v3M10 8V5h4v3M10 8v4M14 8v4',
  feu: 'M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-4 3-5 0 2 1 3 2 3 1-3 0-6 1-9z',
  grue: 'M8 21V4M5 21h6M4 7h16M8 4l12 3M17 7v5M15 12h4v3h-4z',
  bateau: 'M3 14h18l-3 6H6zM6 14V9h12v5M10 9V5h4v4',
  balance: 'M12 4v16M8 20h8M5 7h14M5 7l-3 7h6zM19 7l-3 7h6z',
  coeur: 'M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z',
  alerte: 'M12 4 2.500 20h19zM12 10v4M12 17v.1', calcul: 'M6 3h12v18H6zM9 7h6M9 12h.1M15 12h.1M9 16h.1M15 16h.1',
  ecole: 'M3 10 12 5l9 5-9 5zM7 12v5c3 2 7 2 10 0v-5', journal: 'M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M7 9h7M7 13h7',
};
export const Icone = ({ nom, className = 'size-[22px]' }: { nom: NomIcone; className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden className={`shrink-0 fill-none stroke-current stroke-[1.8] ${className}`} strokeLinecap="round" strokeLinejoin="round"><path d={TRACES[nom]} /></svg>
);

/* ---------- Boutons : trois niveaux, un seul « principal » par bloc ---------- */
const BASE = 'group/btn inline-flex w-max max-w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-semibold transition-[background-color,color,box-shadow,border-color] duration-200 disabled:opacity-60';
const TONS = {
  principal: 'h-12 bg-orange pl-6 pr-5 text-nuit shadow-[0_6px_18px_#eb6d3240] hover:bg-(--survol) hover:text-(--survol-texte) hover:shadow-none',
  secondaire: 'h-12 border-[1.5px] border-current pl-5.5 pr-4.5 hover:border-(--survol) hover:bg-(--survol) hover:text-(--survol-texte)',
  lien: 'min-h-11 underline decoration-orange decoration-2 underline-offset-6 hover:decoration-current',
};
export type Ton = keyof typeof TONS;
const Fleche = () => <Icone nom="avance" className="size-5 transition-transform duration-200 group-hover/btn:translate-x-1" />;
export const Bouton = ({ href, ton = 'secondaire', children, className = '' }: { href: string; ton?: Ton; children: ReactNode; className?: string }) => (
  <Link href={href} className={`${BASE} ${TONS[ton]} ${className}`}>{children}<Fleche /></Link>
);
export const BoutonEnvoi = ({ children, ...p }: ComponentProps<'button'>) => <button {...p} className={`${BASE} ${TONS.principal}`}>{children}<Fleche /></button>;

/* ---------- Tuiles : blanc, gris très clair ou bleu ---------- */
const FONDS = { gris: 'bg-fond', blanc: 'border border-trait bg-white', bleu: 'sombre bg-bleu' };
export type Fond = keyof typeof FONDS;
export const Bento = ({ children, className = '' }: { children: ReactNode; className?: string }) => <div className={`grid gap-3 sm:grid-cols-6 lg:grid-cols-12 ${className}`}>{children}</div>;
export function Tuile({ fond = 'gris', icone, titre, texte, href, suite, className = '', children }: { fond?: Fond; icone?: NomIcone; titre?: ReactNode; texte?: ReactNode; href?: string; suite?: string; className?: string; children?: ReactNode }) {
  const c = `group relative flex flex-col overflow-hidden rounded-tuile p-5 sm:col-span-3 lg:p-6 ${FONDS[fond]} ${className}`;
  const corps = <>
    {icone && <span className={`mb-4 grid size-11 place-items-center rounded-xl ${fond === 'bleu' ? 'bg-cobalt' : 'bg-clair text-bleu'}`}><Icone nom={icone} /></span>}
    {titre && <h3 className={`t-2 ${fond === 'bleu' ? '' : 'text-bleu'}`}>{titre}</h3>}
    {texte && <p className={`mt-1.5 max-w-[60ch] ${fond === 'bleu' ? 'text-[#d3def4]' : 'text-gris'}`}>{texte}</p>}
    {children}
    {suite && <span className="mt-auto flex items-center gap-2 pt-4 font-semibold">{suite}<Icone nom="avance" className="size-5 text-orange transition-transform duration-200 group-hover:translate-x-1" /></span>}
  </>;
  return href ? <Link href={href} className={`${c} transition-[border-color,box-shadow] duration-200 hover:shadow-[0_10px_28px_#071d491f] ${fond === 'blanc' ? 'hover:border-bleu' : ''}`}>{corps}</Link> : <article className={c}>{corps}</article>;
}

/* ---------- Titres ---------- */
export const TeteSection = ({ titre, children, action }: { titre: string; children?: ReactNode; action?: ReactNode }) => (
  <div className="mb-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 lg:mb-7"><div><h2 className="t-1 text-bleu">{titre}</h2>{children && <p className="mt-2 max-w-[68ch] text-pretty text-gris">{children}</p>}</div>{action}</div>
);
export function TetePage({ titre, intro, action, parent, icone }: { titre: string; intro: string; action?: ReactNode; parent?: { nom: string; href: string }; icone?: NomIcone }) {
  return (
    <section className="px-2 pt-2 sm:px-3"><div className="sombre relative overflow-hidden rounded-panneau bg-bleu">
      {icone && <Icone nom={icone} className="pointer-events-none absolute -bottom-10 right-[4%] hidden size-72 stroke-[.7] text-cobalt lg:block" />}
      <div className="relative mx-auto max-w-300 px-5 pb-8 pt-26 lg:px-0 lg:pb-11 lg:pt-30 max-[1260px]:lg:px-8">
        {parent && <Link href={parent.href} className="mb-3 inline-flex min-h-9 items-center text-[15px] text-[#d3def4] underline underline-offset-4 hover:text-white">{parent.nom}</Link>}
        <h1 className="t-page max-w-[18em]">{titre}</h1><p className="mt-3 max-w-[58ch] text-lg leading-snug text-[#d3def4]">{intro}</p>{action && <div className="mt-6 flex flex-wrap gap-3">{action}</div>}
      </div></div></section>
  );
}
