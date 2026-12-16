'use client';
import { motion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { MENU, type NomIcone } from '@/content/site';
import { Icone } from './ui';

const DOCK: { nom: string; href: string; icone: NomIcone }[] = [
  { nom: 'Accueil', href: '/', icone: 'maison' }, { nom: 'Capacités', href: '/souscription', icone: 'bouclier' }, { nom: 'Groupe', href: '/groupe', icone: 'globe' },
  { nom: 'Finances', href: '/finances', icone: 'barres' }, { nom: 'Plus', href: '/menu', icone: 'plus' },
];
const ressort = { type: 'spring', stiffness: 420, damping: 34 } as const;

export function Nav({ logo, bandeau }: { logo: string | null; bandeau: boolean }) {
  const chemin = usePathname();
  const actif = (href: string) => (href === '/' ? chemin === '/' : chemin.startsWith(href));
  const [colle, setColle] = useState(false), [plus, setPlus] = useState(false);
  useEffect(() => { const f = () => setColle(scrollY > 30); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f); }, []);
  useEffect(() => setPlus(false), [chemin]);

  return (<>
    <header className={`fixed left-1/2 z-40 flex w-max -translate-x-1/2 items-center gap-0.5 whitespace-nowrap rounded-full border border-trait bg-white p-1.5 shadow-[0_6px_24px_#071d491a] transition-[top] duration-300 ${colle || !bandeau ? 'top-3.5' : 'top-11'}`}>
      <Link href="/" aria-label="AVENI-RE, accueil" className="flex h-11 items-center px-4 text-lg font-bold tracking-tight text-bleu">{logo ? <img src={logo} alt="AVENI-RE" className="h-10.5 w-auto" /> : 'AVENI-RE'}</Link>
      <nav aria-label="Navigation principale" className="hidden nav:flex">
        {MENU.map(m => (
          <Link key={m.href} href={m.href} aria-current={actif(m.href) ? 'page' : undefined} className="relative flex h-11 items-center rounded-full px-4 text-[15px] font-medium text-bleu transition-colors hover:bg-fond">
            {actif(m.href) && <motion.span layoutId="actif" transition={ressort} className="absolute inset-0 rounded-full bg-clair" />}<span className="relative">{m.nom}</span>
          </Link>))}
      </nav>
      <Link href="/contact" className="flex h-11 items-center rounded-full bg-orange px-5 text-[15px] font-semibold text-nuit transition-colors duration-200 hover:bg-bleu hover:text-white">Soumettre un risque</Link>
    </header>

    <div className="fixed bottom-[calc(12px+env(safe-area-inset-bottom))] left-1/2 z-40 -translate-x-1/2 nav:hidden">
      {plus && (
        <motion.nav id="menu-plus" aria-label="Autres pages" initial={{ opacity: 0, y: 16, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={ressort} className="mb-2 grid gap-1.5 rounded-tuile bg-bleu p-2">
          {[...MENU.filter(m => !DOCK.some(d => d.href === m.href)), { nom: 'Assurer un drone', href: '/drones' }, { nom: 'Contact', href: '/contact' }].map(m => (
            <Link key={m.href} href={m.href} onClick={() => setPlus(false)} className="flex h-11.5 items-center justify-between rounded-full bg-cobalt pl-5 pr-4 font-[520] text-white">{m.nom}<Icone nom="fleche" /></Link>))}
        </motion.nav>)}
      <nav aria-label="Navigation mobile" className="flex gap-1.25 rounded-full bg-bleu p-1.5">
        {DOCK.map(d => {
          const bouton = d.href === '/menu', on = bouton ? plus || !DOCK.some(x => x.href !== '/menu' && actif(x.href)) : !plus && actif(d.href);
          const c = `relative flex h-12 items-center justify-center gap-2 rounded-full text-[15px] font-semibold ${on ? 'px-5 text-bleu max-[400px]:px-3.5' : 'w-12 bg-cobalt text-white max-[400px]:w-11.5'}`;
          const dedans = <>{on && <motion.span layoutId="dock" transition={ressort} className="absolute inset-0 rounded-full bg-white" />}<span className="relative flex items-center gap-2"><Icone nom={d.icone} className={`size-[22px] transition-transform ${bouton && plus ? 'rotate-45' : ''}`} />{on && <span>{d.nom}</span>}</span></>;
          return bouton ? <button key={d.nom} type="button" aria-label="Autres pages" aria-expanded={plus} aria-controls="menu-plus" onClick={() => setPlus(!plus)} className={c}>{dedans}</button>
            : <Link key={d.nom} href={d.href} aria-label={d.nom} className={c}>{dedans}</Link>;
        })}
      </nav>
    </div>
  </>);
}
