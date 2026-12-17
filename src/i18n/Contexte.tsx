'use client';
import { LazyMotion } from 'motion/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, useContext, type ComponentProps, type ReactNode } from 'react';
import type { Dico } from './fr';
import { adresse, sansLangue, type Langue } from './langue';

const Contexte = createContext<{ l: Langue; t: Dico['commun'] } | null>(null);
// Motion n'anime que les pastilles des sélecteurs : son moteur attend que la page soit affichée et le navigateur au repos.
const repos = () => new Promise<void>(r => { const f = () => ('requestIdleCallback' in window ? requestIdleCallback(() => r(), { timeout: 2500 }) : setTimeout(r, 600)); if (document.readyState === 'complete') f(); else addEventListener('load', f, { once: true }); });
const moteur = () => repos().then(() => import('@/lib/mouvement')).then(m => m.default);
export const Langues = ({ l, t, children }: { l: Langue; t: Dico['commun']; children: ReactNode }) => <Contexte value={{ l, t }}><LazyMotion strict features={moteur}>{children}</LazyMotion></Contexte>;
export function useLangue() { const c = useContext(Contexte); if (!c) throw new Error('useLangue hors de <Langues>'); return c; }
export const useChemin = () => sansLangue(usePathname());

/** Lien interne : on écrit toujours l'adresse française, le préfixe de langue s'ajoute tout seul. */
export function Lien({ href, ...p }: Omit<ComponentProps<typeof Link>, 'href'> & { href: string }) { return <Link href={adresse(useLangue().l, href)} {...p} />; }
