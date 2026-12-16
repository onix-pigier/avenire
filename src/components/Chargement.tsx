'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLangue } from '@/i18n/Contexte';

/** Cargo de la marque : c'est lui qui avance sur la ligne de flottaison pendant l'ouverture. */
const Cargo = () => <svg viewBox="0 0 120 52" aria-hidden className="h-11 w-auto"><path fill="#eb6d32" d="M44 12h13v12H44zM72 12h13v12H72z" /><path fill="#1b448f" d="M58 12h13v12H58zM44 0h13v11H44zM86 25h13v9H86z" /><path fill="#a9bfe8" d="M58 0h13v11H58zM44 25h13v9H44zM72 25h13v9H72z" /><path fill="#0c2f70" d="M58 25h13v9H58zM86 12h13v12H86z" /><path fill="#14203a" d="M18 8h18v26H18z" /><path fill="#fff" d="M22 13h10v4H22z" /><path fill="#eb6d32" d="M23 0h8v8h-8z" /><path fill="#071d49" d="M4 34h112c-3 9-9 15-16 18H16C9 49 5 42 4 34z" /></svg>;

/** Écran d'ouverture : suit le vrai chargement (polices, images visibles), une seule fois par visite. */
export function Ouverture({ children }: { children: ReactNode }) {
  const { t } = useLangue(), [p, setP] = useState(.12), [fini, setFini] = useState(false), boite = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const html = document.documentElement; if (html.classList.contains('deja')) { setFini(true); return; }
    const debut = performance.now(); let faits = 0, parti = false, minuterie = 0;
    const images = [...document.images].filter(i => i.getBoundingClientRect().top < innerHeight && i.loading !== 'lazy');
    const taches: Promise<unknown>[] = [document.fonts.ready, ...images.map(i => i.decode().catch(() => null))];
    const avancer = () => setP(.12 + .88 * ++faits / taches.length);
    const partir = () => { if (parti) return; parti = true; setP(1); minuterie = window.setTimeout(() => { html.classList.add('leve'); try { sessionStorage.setItem('ouvert', '1'); } catch { /* navigation privée */ } minuterie = window.setTimeout(() => { html.classList.add('deja'); setFini(true); }, 800); }, 420); };
    taches.forEach(x => x.then(avancer)); Promise.all(taches).then(() => { minuterie = window.setTimeout(partir, Math.max(0, 650 - (performance.now() - debut))); });
    const secours = window.setTimeout(partir, 3000); return () => { clearTimeout(secours); clearTimeout(minuterie); };
  }, []);
  if (fini) return null;
  return (
    <div id="ouverture" ref={boite} role="progressbar" aria-label={t.chargement} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(p * 100)} className="fixed inset-0 z-100 grid place-items-center rounded-b-panneau bg-white transition-transform duration-800 ease-calme [.leve_&]:-translate-y-full">
      <div className="w-[min(420px,74vw)]"><div className="mb-14 grid place-items-center">{children}</div>
        <div className="relative pr-[104px]"><div className="transition-transform duration-500 ease-out" style={{ transform: `translateX(${p * 100}%)` }}><span className="block w-0"><Cargo /></span></div></div>
        <div className="-mt-1 h-1.5 overflow-hidden rounded-full bg-clair"><div className="h-full origin-left rounded-full bg-bleu transition-transform duration-500 ease-out" style={{ transform: `scaleX(${p})` }} /></div></div>
    </div>
  );
}

/** Barre fine en haut de l'écran entre deux pages. */
export function Progression() {
  const chemin = usePathname(), [p, setP] = useState(0), min = useRef(0);
  useEffect(() => {
    const clic = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a'); if (!a || e.defaultPrevented && !a.href || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank' || a.hasAttribute('download')) return;
      const u = new URL(a.href, location.href); if (u.origin !== location.origin || u.pathname === location.pathname || /\.\w+$/.test(u.pathname)) return;
      clearInterval(min.current); setP(.15); min.current = window.setInterval(() => setP(x => x + (.92 - x) * .14), 180);
    };
    document.addEventListener('click', clic, true); return () => { document.removeEventListener('click', clic, true); clearInterval(min.current); };
  }, []);
  useEffect(() => { clearInterval(min.current); setP(x => (x ? 1 : 0)); const r = setTimeout(() => setP(0), 380); return () => clearTimeout(r); }, [chemin]);
  return <div aria-hidden className={`pointer-events-none fixed inset-x-0 top-0 z-90 h-1 transition-opacity duration-300 ${p ? 'opacity-100' : 'opacity-0'}`}><div className={`h-full origin-left rounded-r-full bg-orange ${p ? 'transition-transform duration-300 ease-out' : ''}`} style={{ transform: `scaleX(${p})` }} /></div>;
}

/** Silhouette d'une page intérieure, pendant que la suivante arrive. */
export const Silhouette = () => { const g = 'animate-attente rounded-tuile bg-clair'; return (
  <div role="status" aria-label={useLangue().t.chargement} className="px-2 pt-2 sm:px-3"><div className="h-[46svh] min-h-80 animate-attente rounded-panneau bg-clair lg:h-[min(660px,76svh)]" /><div className="mx-auto mt-10 grid max-w-[1360px] gap-3 px-2 lg:grid-cols-3"><div className={`h-14 lg:col-span-2 ${g}`} /><span className="max-lg:hidden" />{[0, 1, 2].map(i => <div key={i} className={`h-64 ${g}`} />)}</div></div>); };
