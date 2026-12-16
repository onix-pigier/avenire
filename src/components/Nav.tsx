'use client';
import { motion } from 'motion/react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { MENU, type NomIcone } from '@/content/site';
import { Lien, useChemin, useLangue } from '@/i18n/Contexte';
import { adresse } from '@/i18n/langue';
import { Logo } from './Logo';
import { Icone } from './ui';

const DOCK = [['accueil', '/', 'maison'], ['souscription', '/souscription', 'bouclier'], ['apropos', '/a-propos', 'globe'], ['finances', '/finances', 'barres']] as const satisfies readonly (readonly [string, string, NomIcone])[];
const ressort = { type: 'spring', stiffness: 420, damping: 34 } as const;

export function Nav({ logo, bandeau }: { logo: string | null; bandeau: boolean }) {
  const { l, t } = useLangue(), chemin = useChemin();
  const actif = (href: string) => (href === '/' ? chemin === '/' : chemin.startsWith(href));
  const [colle, setColle] = useState(false), [plus, setPlus] = useState(false);
  useEffect(() => { const f = () => setColle(scrollY > 30); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f); }, []);
  useEffect(() => setPlus(false), [chemin]);
  const autre = l === 'fr' ? 'en' : 'fr';

  return (<>
    <header className={`fixed inset-x-4 z-40 mx-auto flex max-w-[1360px] items-center justify-between gap-2 rounded-full border border-white/60 bg-white/80 p-2 shadow-[0_12px_40px_#071d4924] backdrop-blur-xl backdrop-saturate-150 transition-[top] duration-300 sm:inset-x-6 lg:p-2.5 ${colle || !bandeau ? 'top-3.5' : 'top-11'}`}>
      <Lien href="/" aria-label={t.nav.accueil} className="flex h-13 shrink-0 items-center rounded-full pl-4 pr-2 lg:h-15 lg:pl-5"><Logo src={logo} className="h-11 lg:h-13" /></Lien>
      <nav aria-label={t.nav.principale} className="hidden nav:flex">
        {MENU.map(m => (
          <Lien key={m.href} href={m.href} aria-current={actif(m.href) ? 'page' : undefined} className="group/n relative flex h-13 items-center whitespace-nowrap rounded-full px-3 text-base font-medium text-nuit min-[1400px]:px-4.5 min-[1400px]:text-[17px]">
            {actif(m.href) ? <motion.span layoutId="actif" transition={ressort} className="absolute inset-0 rounded-full bg-bleu" /> : <span className="absolute inset-0 rounded-full transition-colors group-hover/n:bg-white" />}<span className={`relative ${actif(m.href) ? 'text-white' : ''}`}>{t.menu[m.cle]}</span>
          </Lien>))}
      </nav>
      <div className="flex shrink-0 items-center gap-1.5">
        <Link href={adresse(autre, chemin)} hrefLang={autre} lang={autre} aria-label={t.nav.langue} className="grid size-12 place-items-center rounded-full text-[15px] font-semibold text-nuit transition-colors hover:bg-white lg:size-13">{autre.toUpperCase()}</Link>
        <Lien href="/contact" className="flex h-12 items-center whitespace-nowrap rounded-full bg-orange px-5 font-semibold text-nuit transition-colors duration-200 hover:bg-bleu hover:text-white lg:h-15 lg:px-6 min-[1400px]:px-7"><span className="sm:hidden">{t.nav.soumettreCourt}</span><span className="max-sm:hidden">{t.nav.soumettre}</span></Lien>
      </div>
    </header>

    <div className="fixed bottom-[calc(12px+env(safe-area-inset-bottom))] left-1/2 z-40 -translate-x-1/2 nav:hidden">
      {plus && (
        <motion.nav id="menu-plus" aria-label={t.nav.autres} initial={{ opacity: 0, y: 16, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={ressort} className="mb-2 grid gap-1.5 rounded-[30px] bg-nuit p-2">
          {([['assistance', '/assistance-technique'], ['engagements', '/engagements'], ['actualites', '/actualites'], ['documents', '/documents'], ['drones', '/drones'], ['contact', '/contact']] as const).map(([c, h]) => (
            <Lien key={h} href={h} onClick={() => setPlus(false)} className="flex h-13 items-center justify-between rounded-full bg-cobalt pl-5 pr-4 font-medium text-white">{t.menu[c]}<Icone nom="fleche" /></Lien>))}
        </motion.nav>)}
      <nav aria-label={t.nav.mobile} className="flex gap-1.25 rounded-full bg-nuit p-[7px] shadow-[0_12px_34px_#071d4959]">
        {DOCK.map(([c, h, icone]) => { const on = !plus && actif(h); return <Lien key={h} href={h} aria-label={t.menu[c]} aria-current={on ? 'page' : undefined} className={pastille(on)}><Dedans on={on} icone={icone} nom={t.menu[c]} /></Lien>; })}
        {(() => { const on = plus || !DOCK.some(d => actif(d[1])); return <button type="button" aria-label={t.nav.autres} aria-expanded={plus} aria-controls="menu-plus" onClick={() => setPlus(!plus)} className={pastille(on)}><Dedans on={on} icone="plus" nom={t.nav.plus} tourne={plus} /></button>; })()}
      </nav>
    </div>
  </>);
}

const pastille = (on: boolean) => `relative flex h-13 items-center justify-center gap-2 whitespace-nowrap rounded-full text-base font-semibold ${on ? 'px-5 text-bleu max-[400px]:px-3.5' : 'w-13 bg-cobalt text-white max-[400px]:w-12'}`;
const Dedans = ({ on, icone, nom, tourne }: { on: boolean; icone: NomIcone; nom: string; tourne?: boolean }) => <>{on && <motion.span layoutId="dock" transition={ressort} className="absolute inset-0 rounded-full bg-white" />}<span className="relative flex items-center gap-2"><Icone nom={icone} className={`size-[22px] transition-transform ${tourne ? 'rotate-45' : ''}`} />{on && <span>{nom}</span>}</span></>;
