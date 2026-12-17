import type { ComponentProps, ReactNode } from 'react';
import type { NomIcone, Photo as NomPhoto } from '@/content/site';
import { Lien } from '@/i18n/Contexte';
import { ImageCadre } from './Image';

/* ---------- Icônes ---------- */
const TRACES: Record<NomIcone, string> = {
  fleche: 'M7 17 17 7M8 7h9v9', avance: 'M5 12h14M13 6l6 6-6 6', plus: 'M12 5v14M5 12h14', croix: 'M6 6l12 12M18 6 6 18', coche: 'M5 12.5 10 17.5 19 7',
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
  cookie: 'M12 3a9 9 0 1 0 9 9 4 4 0 0 1-4-4 4 4 0 0 1-5-5zM9 10h.1M8.500 15h.1M14 15.500h.1M13 11h.1', photo: 'M4 5h16v14H4zM4 16l5-5 4 4 2-2 5 5M15 9h.1',
};
export const Icone = ({ nom, className = 'size-[22px]' }: { nom: NomIcone; className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden className={`shrink-0 fill-none stroke-current stroke-[1.8] ${className}`} strokeLinecap="round" strokeLinejoin="round"><path d={TRACES[nom]} /></svg>
);

/* ---------- Boutons : pilule et rond fléché. Un seul « principal » par bloc ---------- */
const TONS = {
  principal: 'bg-orange text-nuit group-hover/btn:bg-(--survol) group-hover/btn:text-(--survol-texte)',
  blanc: 'bg-white text-bleu group-hover/btn:bg-orange group-hover/btn:text-nuit',
  contour: 'text-current shadow-[inset_0_0_0_1.5px_currentColor] group-hover/btn:bg-(--survol) group-hover/btn:text-(--survol-texte) group-hover/btn:shadow-none',
};
export type Ton = keyof typeof TONS;
const BASE = 'group/btn inline-flex w-max max-w-full whitespace-nowrap rounded-full font-semibold';
/** Rond qui tourne : seulement dans un bouton, pendant une action. */
export const Rotation = () => <span aria-hidden className="size-5 animate-spin rounded-full border-[2.5px] border-current border-r-transparent" />;
const Pilule = ({ ton, children, occupe }: { ton: Ton; children: ReactNode; occupe?: boolean }) => {
  const c = `grid h-13 place-items-center rounded-full transition-[background-color,color,translate] duration-300 ${TONS[ton]}`;
  return <><span className={`${c} min-w-0 px-4.5 min-[360px]:px-6`}>{children}</span><span className={`${c} w-13 shrink-0 group-hover/btn:translate-x-1`}>{occupe ? <Rotation /> : <Icone nom="fleche" className="size-[22px] transition-[rotate] duration-300 group-hover/btn:rotate-45" />}</span></>;
};
export const Bouton = ({ href, ton = 'contour', children, className = '' }: { href: string; ton?: Ton; children: ReactNode; className?: string }) => (
  <Lien href={href} className={`${BASE} ${className}`}><Pilule ton={ton}>{children}</Pilule></Lien>
);
export const BoutonAction = ({ children, ton = 'principal', occupe = false, className = '', ...p }: ComponentProps<'button'> & { ton?: Ton; occupe?: boolean }) => (
  <button type="button" disabled={occupe} aria-busy={occupe} {...p} className={`${BASE} disabled:cursor-progress disabled:opacity-70 ${className}`}><Pilule ton={ton} occupe={occupe}>{children}</Pilule></button>
);
/** Lien de texte, pour la troisième place dans la hiérarchie. */
export const LienTexte = ({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) => (
  <Lien href={href} className={`group/l inline-flex min-h-11 items-center gap-2 font-semibold ${className}`}><span className="underline decoration-orange decoration-2 underline-offset-6 group-hover/l:decoration-current">{children}</span><Icone nom="avance" className="size-5 transition-transform group-hover/l:translate-x-1" /></Lien>
);

/* ---------- Photos : fond d'attente, cadrage, parallaxe légère (en CSS ; les cadres autour sont en `overflow-clip`, sinon elle suivrait le cadre au lieu de la page). Sans `alt`, la description vient de `commun.photos`. `nuit` : fond sombre, quand du texte blanc passe dessus ---------- */
export function Photo({ nom, src, alt, tailles = '100vw', priorite = false, parallaxe = false, nuit = false, cadrage, className = '' }: { nom?: NomPhoto; src?: string; alt?: string; tailles?: string; priorite?: boolean; parallaxe?: boolean; nuit?: boolean; cadrage?: string; className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-clip ${nuit ? 'bg-nuit' : 'bg-clair'} ${className}`}>
      <div className={parallaxe ? 'glisse absolute inset-x-0 -inset-y-[6%]' : 'absolute inset-0'}><ImageCadre {...{ src, nom, alt, tailles, priorite, nuit, cadrage }} /></div>
    </div>
  );
}

/* ---------- Encoche : la page mord dans la photo, avec deux raccords concaves ---------- */
const Raccord = ({ className }: { className: string }) => <svg viewBox="0 0 32 32" aria-hidden className={`absolute size-8 ${className}`}><path d="M0 0v32h32A32 32 0 0 1 0 0z" /></svg>;
const COINS = {
  'bas-gauche': ['bottom-0 left-0 rounded-tr-panneau', 'bottom-[calc(100%-1px)] left-0', 'bottom-0 left-[calc(100%-1px)]'],
  'bas-droite': ['bottom-0 right-0 rounded-tl-panneau', 'bottom-[calc(100%-1px)] right-0 -rotate-90', 'bottom-0 right-[calc(100%-1px)] -rotate-90'],
  'haut-droite': ['right-0 top-0 rounded-bl-panneau', 'right-[calc(100%-1px)] top-0 rotate-180', 'right-0 top-[calc(100%-1px)] rotate-180'],
} as const;
/** À poser à côté de la photo, jamais dedans : le coin arrondi de la photo rognerait le texte. */
export function Encoche({ coin, children, className = '', teinte = 'bg-white fill-white' }: { coin: keyof typeof COINS; children: ReactNode; className?: string; teinte?: string }) {
  const [bloc, a, b] = COINS[coin];
  return <div className={`absolute z-10 ${teinte} ${bloc} ${className}`}><Raccord className={a} /><Raccord className={b} />{children}</div>;
}

/* ---------- Tuiles ---------- */
const FONDS = { gris: 'bg-fond', blanc: 'border border-trait bg-white', bleu: 'sombre bg-bleu', clair: 'bg-clair' };
export type Fond = keyof typeof FONDS;
export const Bento = ({ children, className = '' }: { children: ReactNode; className?: string }) => <div className={`grid gap-2.5 sm:grid-cols-6 sm:gap-3 lg:grid-cols-12 ${className}`}>{children}</div>;
export function Tuile({ fond = 'gris', icone, titre, texte, href, suite, className = '', children }: { fond?: Fond; icone?: NomIcone; titre?: ReactNode; texte?: ReactNode; href?: string; suite?: string; className?: string; children?: ReactNode }) {
  const c = `group relative flex flex-col overflow-hidden rounded-tuile p-6 sm:col-span-3 lg:p-8 ${FONDS[fond]} ${className}`, bleu = fond === 'bleu';
  const corps = <>
    {icone && <span className={`mb-6 grid size-13 place-items-center rounded-full ${bleu ? 'bg-cobalt' : fond === 'clair' ? 'bg-white text-bleu' : 'bg-clair text-bleu'}`}><Icone nom={icone} /></span>}
    {titre && <h3 className={`t-2 relative z-1 ${bleu ? '' : 'text-bleu'}`}>{titre}</h3>}
    {texte && <p className={`relative z-1 mt-2.5 max-w-[52ch] text-pretty ${bleu ? 'text-brume' : 'text-gris'}`}>{texte}</p>}
    {children}
    {suite && <span className={`relative z-1 mt-auto flex items-center gap-2 pt-7 font-semibold ${bleu ? '' : 'text-bleu'}`}><span className="underline decoration-orange decoration-2 underline-offset-6">{suite}</span><Icone nom="avance" className="size-5 transition-transform duration-300 group-hover:translate-x-1" /></span>}
  </>;
  return href ? <Lien href={href} className={`${c} ${fond === 'blanc' ? 'transition-colors hover:border-bleu' : ''}`}>{corps}</Lien> : <article className={c}>{corps}</article>;
}
/** Carte inclinée posée sur une tuile. Elle se redresse au survol. */
export const CarteVolante = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div aria-hidden className={`absolute rounded-[22px] px-5 py-4 shadow-[0_14px_30px_#071d492e] transition-[rotate,translate] duration-500 ease-ressort group-hover:-translate-y-1.5 group-hover:rotate-0 ${className}`}>{children}</div>
);

/* ---------- Titres ---------- */
export const TeteSection = ({ titre, children, action }: { titre: string; children?: ReactNode; action?: ReactNode }) => (
  <div className="mb-7 flex flex-wrap items-end justify-between gap-x-12 gap-y-5 lg:mb-10"><div className="max-w-[46rem]"><h2 className="t-1 text-bleu">{titre}</h2>{children && <p className="mt-4 max-w-[58ch] text-pretty text-lg leading-snug text-gris">{children}</p>}</div>{action}</div>
);
/** En-tête des pages intérieures : une photo, et le titre dans l'encoche. Jamais de texte sur la photo. */
export function TetePage({ titre, intro, photo, cadrage, action, parent }: { titre: string; intro: string; photo: NomPhoto; cadrage?: string; action?: ReactNode; parent?: { nom: string; href: string } }) {
  return (
    <section className="relative px-2 pt-2 sm:px-3">
      <div className="relative h-[46svh] min-h-72 overflow-clip rounded-panneau lg:h-[min(660px,76svh)] lg:min-h-130"><Photo nom={photo} cadrage={cadrage} priorite parallaxe /></div>
      <div className="px-2 pt-6 lg:absolute lg:bottom-0 lg:left-3 lg:w-[min(56%,calc(max(20px,(100vw-1360px)/2-12px)+690px))] lg:rounded-tr-panneau lg:bg-white lg:pb-1 lg:pl-[max(20px,calc((100vw-1360px)/2-12px))] lg:pr-12 lg:pt-9">
        <Raccord className="bottom-[calc(100%-1px)] left-0 hidden fill-white lg:block" /><Raccord className="bottom-0 left-[calc(100%-1px)] hidden fill-white lg:block" />
        {parent && <Lien href={parent.href} className="mb-2 inline-flex min-h-11 items-center gap-2 font-medium text-gris hover:text-bleu"><Icone nom="avance" className="size-4 rotate-180" />{parent.nom}</Lien>}
        <h1 className="t-page text-bleu">{titre}</h1><p className="mt-4 max-w-[50ch] text-pretty text-lg leading-snug text-gris">{intro}</p>{action && <div className="mt-6 flex flex-wrap gap-3 text-bleu">{action}</div>}
      </div>
    </section>
  );
}
