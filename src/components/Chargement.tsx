'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { sansLangue } from '@/i18n/langue';
import { SilhouetteActualites, SilhouetteArticle, SilhouetteContact, SilhouetteDocuments, SilhouetteFinances, SilhouetteLecteur, SilhouettePage } from './Silhouettes';

const SILHOUETTES: [RegExp, () => React.ReactNode][] = [[/^\/documents\/./, SilhouetteLecteur], [/^\/documents/, SilhouetteDocuments], [/^\/actualites\/./, SilhouetteArticle], [/^\/actualites/, SilhouetteActualites], [/^\/contact/, SilhouetteContact], [/^\/finances/, SilhouetteFinances]];

/** Entre deux pages : une barre part dès le clic, avant toute réponse du serveur. Si l'attente dépasse 400 ms, la silhouette de la page demandée prend la place. */
export function Progression() {
  const chemin = usePathname(), [p, setP] = useState(0), rythme = useRef(0), [vers, setVers] = useState<string | null>(null);
  const Silhouette = vers === null ? null : SILHOUETTES.find(([r]) => r.test(vers))?.[1] ?? SilhouettePage;
  useEffect(() => {
    const clic = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a'); if (!a?.href || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank' || a.hasAttribute('download')) return;
      const u = new URL(a.href, location.href); if (u.origin !== location.origin || u.pathname === location.pathname || /\.\w+$/.test(u.pathname)) return;
      document.documentElement.classList.add('navigue');
      clearInterval(rythme.current); setP(.15); setVers(null); let tours = 0;
      rythme.current = window.setInterval(() => { if (++tours === 2) setVers(sansLangue(u.pathname)); if (tours > 60) { clearInterval(rythme.current); setP(0); setVers(null); } else setP(x => x + (.92 - x) * .12); }, 200);
    };
    document.addEventListener('click', clic, true); return () => { document.removeEventListener('click', clic, true); clearInterval(rythme.current); };
  }, []);
  useEffect(() => { clearInterval(rythme.current); setVers(null); setP(x => (x ? 1 : 0)); const r = setTimeout(() => setP(0), 320); return () => clearTimeout(r); }, [chemin]);
  return <>{Silhouette && <div className="fixed inset-0 z-30 animate-[page_.15s_ease-out] overflow-hidden bg-white"><Silhouette /></div>}<div aria-hidden className={`pointer-events-none fixed inset-x-0 top-0 z-90 h-1 transition-opacity duration-200 ${p ? 'opacity-100' : 'opacity-0'}`}><div className={`h-full origin-left rounded-r-full bg-orange ${p ? 'transition-transform duration-300 ease-out' : ''}`} style={{ transform: `scaleX(${p})` }} /></div></>;
}
