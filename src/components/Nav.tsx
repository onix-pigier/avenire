'use client';
import * as m from 'motion/react-m';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { MENU, type NomIcone } from '@/content/site';
import { Lien, useChemin, useLangue } from '@/i18n/Contexte';
import { adresse } from '@/i18n/langue';
import { retenir } from '@/lib/preference';
import { Logo } from './Logo';
import { Icone } from './ui';

const DOCK = [['accueil', '/', 'maison'], ['souscription', '/souscription', 'bouclier'], ['apropos', '/a-propos', 'globe'], ['finances', '/finances', 'barres']] as const satisfies readonly (readonly [string, string, NomIcone])[];
const ressort = { type: 'spring', stiffness: 420, damping: 34 } as const;

export function Nav({ logo }: { logo: string | null }) {
  const { l, t } = useLangue(), chemin = useChemin();
  const actif = (href: string) => (href === '/' ? chemin === '/' : chemin.startsWith(href));
  const [plus, setPlus] = useState(false);
  useEffect(() => setPlus(false), [chemin]);
  const autre = l === 'fr' ? 'en' : 'fr';

  return (<>
    <header className="fixed max-nav:couche:absolute inset-x-4 z-40 mx-auto flex max-w-[1360px] items-center justify-between gap-2 rounded-full top-3.5 border border-white/60 bg-white/90 p-1.5 shadow-[0_12px_40px_#071d4924] sm:inset-x-6 sm:p-2 lg:bg-white/80 lg:p-2.5 lg:backdrop-blur-lg lg:backdrop-saturate-150">
      <Lien href="/" aria-label={t.nav.accueil} className="flex h-13 shrink-0 items-center rounded-full pl-2.5 pr-1 min-[360px]:pl-4 min-[360px]:pr-2 lg:h-15 lg:pl-5"><Logo src={logo} className="h-9 min-[360px]:h-11 lg:h-13" /></Lien>
      <nav aria-label={t.nav.principale} className="hidden nav:flex">
        {MENU.map(x => (
          <Lien key={x.href} href={x.href} aria-current={actif(x.href) ? 'page' : undefined} className="group/n relative flex h-13 items-center whitespace-nowrap rounded-full px-3 text-base font-medium text-nuit min-[1400px]:px-4.5 min-[1400px]:text-[17px]">
            {actif(x.href) ? <m.span layoutId="actif" transition={ressort} className="absolute inset-0 rounded-full bg-bleu" /> : <span className="absolute inset-0 rounded-full transition-colors group-hover/n:bg-white" />}<span className={`relative ${actif(x.href) ? 'text-white' : ''}`}>{t.menu[x.cle]}</span>
          </Lien>))}
      </nav>
      <div className="flex shrink-0 items-center gap-0.5 sm:gap-1.5">
        <Link href={adresse(autre, chemin)} hrefLang={autre} lang={autre} onClick={() => retenir(autre)} aria-label={t.nav.langue} className="grid size-11 place-items-center rounded-full text-[15px] sm:size-12 font-semibold text-nuit transition-colors hover:bg-white lg:size-13">{autre.toUpperCase()}</Link>
        <Lien href="/contact" className="flex h-12 items-center whitespace-nowrap rounded-full bg-orange px-4 font-semibold min-[360px]:px-5 text-nuit transition-colors duration-200 hover:bg-bleu hover:text-white lg:h-15 lg:px-6 min-[1400px]:px-7"><span className="sm:hidden">{t.nav.soumettreCourt}</span><span className="max-sm:hidden">{t.nav.soumettre}</span></Lien>
      </div>
    </header>

    <div className="fixed bottom-[calc(12px+env(safe-area-inset-bottom))] left-1/2 z-40 -translate-x-1/2 nav:hidden">
      {plus && (
        <nav id="menu-plus" aria-label={t.nav.autres} className="mb-2 grid max-h-[calc(100svh-180px)] animate-surgir overflow-y-auto overscroll-contain gap-1.5 rounded-[30px] bg-nuit p-2">
          {([['assistance', '/assistance-technique'], ['engagements', '/engagements'], ['actualites', '/actualites'], ['documents', '/documents'], ['drones', '/drones'], ['contact', '/contact']] as const).map(([c, h]) => (
            <Lien key={h} href={h} onClick={() => setPlus(false)} className="flex h-13 items-center justify-between rounded-full bg-cobalt pl-5 pr-4 font-medium text-white">{t.menu[c]}<Icone nom="fleche" /></Lien>))}
        </nav>)}
      <nav aria-label={t.nav.mobile} className="flex gap-1 rounded-full bg-nuit p-1.5 min-[360px]:gap-1.25 min-[360px]:p-[7px] shadow-[0_12px_34px_#071d4959]">
        {DOCK.map(([c, h, icone]) => { const on = !plus && actif(h); return <Lien key={h} href={h} aria-label={t.menu[c]} aria-current={on ? 'page' : undefined} className={pastille(on)}><Dedans on={on} icone={icone} nom={t.menu[c]} /></Lien>; })}
        {(() => { const on = plus || !DOCK.some(d => actif(d[1])); return <button type="button" aria-label={t.nav.autres} aria-expanded={plus} aria-controls="menu-plus" onClick={() => setPlus(!plus)} className={pastille(on)}><Dedans on={on} icone="plus" nom={t.nav.plus} tourne={plus} /></button>; })()}
      </nav>
    </div>
  </>);
}

const pastille = (on: boolean) => `relative flex h-12 items-center justify-center gap-2 min-[380px]:h-13 whitespace-nowrap rounded-full text-[15px] font-semibold min-[400px]:text-base ${on ? 'px-3 text-bleu min-[360px]:px-3.5 min-[400px]:px-5' : 'w-11 bg-cobalt text-white min-[380px]:w-12 min-[400px]:w-13'}`;
const Dedans = ({ on, icone, nom, tourne }: { on: boolean; icone: NomIcone; nom: string; tourne?: boolean }) => <>{on && <m.span layoutId="dock" transition={ressort} className="absolute inset-0 rounded-full bg-white" />}<span className="relative flex items-center gap-2"><Icone nom={icone} className={`size-[22px] transition-transform ${tourne ? 'rotate-45' : ''}`} />{on && <span>{nom}</span>}</span></>;
