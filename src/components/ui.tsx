import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import type { NomIcone } from '@/content/site';

/* ---------- Icônes ---------- */
const TRACES: Record<NomIcone, string> = {
  fleche: 'M7 17 17 7M8 7h9v9', plus: 'M12 5v14M5 12h14',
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

/* ---------- Bouton : pilule + rond fléché ---------- */
const TONS = { noir: 'bg-noir text-white', blanc: 'bg-white text-noir', orange: 'bg-orange text-noir' };
const Contenu = ({ ton, children }: { ton: keyof typeof TONS; children: ReactNode }) => (<>
  <span className={`grid h-14 place-items-center rounded-full px-6.5 ${TONS[ton]}`}>{children}</span>
  <span className={`grid size-14 place-items-center rounded-full transition-transform duration-350 ease-ressort group-hover/btn:translate-x-1.5 group-hover/btn:rotate-45 ${TONS[ton]}`}><Icone nom="fleche" /></span>
</>);
const base = 'group/btn inline-flex w-max max-w-full whitespace-nowrap font-[560]';
export const Bouton = ({ href, ton = 'noir', children, className = '' }: { href: string; ton?: keyof typeof TONS; children: ReactNode; className?: string }) => (
  <Link href={href} className={`${base} ${className}`}><Contenu ton={ton}>{children}</Contenu></Link>
);
export const BoutonEnvoi = ({ children, ...p }: ComponentProps<'button'>) => (
  <button {...p} className={`${base} disabled:opacity-60`}><Contenu ton="noir">{children}</Contenu></button>
);
export const Rond = ({ className = 'bg-white text-noir', nom = 'fleche' }: { className?: string; nom?: NomIcone }) => (
  <span className={`grid size-13 shrink-0 place-items-center rounded-full transition-[rotate,background-color,color] duration-300 group-hover:rotate-45 group-hover:bg-orange group-hover:text-noir ${className}`}><Icone nom={nom} /></span>
);

/* ---------- Encoche : un coin du panneau mordu par la page, avec deux raccords concaves ---------- */
const Raccord = ({ className }: { className: string }) => (
  <svg viewBox="0 0 32 32" aria-hidden className={`absolute size-8 fill-white ${className}`}><path d="M0 0v32h32A32 32 0 0 1 0 0z" /></svg>
);
export function Encoche({ coin, children, className = '' }: { coin: 'bas-gauche' | 'haut-droite'; children: ReactNode; className?: string }) {
  const bas = coin === 'bas-gauche';
  return (
    <div className={`absolute z-10 bg-white ${bas ? 'bottom-0 left-0 rounded-tr-panneau pr-3 pt-3' : 'right-0 top-0 rounded-bl-tuile pb-3 pl-3'} ${className}`}>
      <Raccord className={bas ? 'bottom-[calc(100%-1px)] left-0' : 'right-[calc(100%-1px)] top-0 rotate-180'} />
      <Raccord className={bas ? 'bottom-0 left-[calc(100%-1px)]' : 'right-0 top-[calc(100%-1px)] rotate-180'} />
      {children}
    </div>
  );
}

/* ---------- Tuiles du bento ---------- */
const FONDS = { clair: 'bg-clair', bleu: 'bg-bleu text-white', vif: 'bg-vif text-white', noir: 'bg-noir text-white', orange: 'bg-orange', peche: 'bg-peche' };
const TEXTES = { clair: 'text-[#33415f]', bleu: 'text-[#cfdcf6]', vif: 'text-white', noir: 'text-[#c3c9d6]', orange: 'text-[#3a1504]', peche: 'text-[#5b2c14]' };
export type Fond = keyof typeof FONDS;
export const Bento = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`grid gap-2 sm:grid-cols-6 sm:gap-3 lg:grid-cols-12 ${className}`}>{children}</div>
);
export function Tuile({ fond = 'clair', titre, texte, href, className = '', children }: { fond?: Fond; titre?: ReactNode; texte?: ReactNode; href?: string; className?: string; children?: ReactNode }) {
  const c = `group relative flex min-h-70 flex-col overflow-hidden rounded-tuile p-6 sm:col-span-3 lg:p-9 ${FONDS[fond]} ${className}`;
  const corps = <>{titre && <h3 className="t-2 relative z-1">{titre}</h3>}{texte && <p className={`relative z-1 mt-3 max-w-[36ch] ${TEXTES[fond]}`}>{texte}</p>}{children}</>;
  return href ? <Link href={href} className={c}>{corps}</Link> : <article className={c}>{corps}</article>;
}
export const CarteVolante = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`absolute rounded-[22px] px-5 py-4 shadow-[0_14px_30px_#071d4933] transition-[rotate,translate] duration-500 ease-ressort group-hover:-translate-y-1.5 group-hover:rotate-0 ${className}`}>{children}</div>
);

/* ---------- Titres ---------- */
export const TeteSection = ({ titre, children }: { titre: string; children?: ReactNode }) => (
  <div className="mb-7 grid gap-5 px-2 lg:mb-14 lg:grid-cols-[1.7fr_1fr] lg:items-end lg:px-7"><h2 className="t-1">{titre}</h2>{children && <div className="max-w-[44ch] text-lg text-gris">{children}</div>}</div>
);
export function TetePage({ titre, intro, fond = 'vif', action, children, parent }: { titre: string; intro: string; fond?: Fond; action?: ReactNode; children?: ReactNode; parent?: { nom: string; href: string } }) {
  return (
    <section className="px-2 pt-2 sm:px-3">
      <div className={`relative overflow-hidden rounded-panneau ${FONDS[fond]}`}>
        <div className="relative z-2 flex min-h-[460px] flex-col justify-between gap-12 px-5.5 pb-8 pt-32 lg:min-h-[600px] lg:px-11 lg:pb-11 lg:pt-36">
          <div>{parent && <Link href={parent.href} className="mb-5 inline-flex h-11 items-center rounded-full bg-white px-5 text-base font-[520] text-noir hover:bg-noir hover:text-white">{parent.nom}</Link>}<h1 className="t-geant max-w-[6.6em] text-[clamp(46px,8vw,124px)]">{titre}</h1></div>
          <div className="flex flex-col items-start gap-7"><p className="max-w-[34ch] text-xl leading-snug lg:text-2xl">{intro}</p>{action}</div>
        </div>
        {children}
      </div>
    </section>
  );
}
