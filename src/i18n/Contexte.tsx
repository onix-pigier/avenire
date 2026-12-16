'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, useContext, type ComponentProps, type ReactNode } from 'react';
import type { Dico } from './fr';
import { adresse, sansLangue, type Langue } from './langue';

const Contexte = createContext<{ l: Langue; t: Dico['commun'] } | null>(null);
export const Langues = ({ l, t, children }: { l: Langue; t: Dico['commun']; children: ReactNode }) => <Contexte value={{ l, t }}>{children}</Contexte>;
export function useLangue() { const c = useContext(Contexte); if (!c) throw new Error('useLangue hors de <Langues>'); return c; }
export const useChemin = () => sansLangue(usePathname());

/** Lien interne : on écrit toujours l'adresse française, le préfixe de langue s'ajoute tout seul. */
export function Lien({ href, ...p }: Omit<ComponentProps<typeof Link>, 'href'> & { href: string }) { return <Link href={adresse(useLangue().l, href)} {...p} />; }
