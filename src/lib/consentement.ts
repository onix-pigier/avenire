'use client';
import { useSyncExternalStore } from 'react';

/** Choix du visiteur, gardé six mois dans un cookie du site. Aucun service tiers ne s'active sans lui.
 *  Pour ajouter une mesure d'audience : nouvelle clé ici, nouvelle ligne dans Cookies.tsx, et ne charger le script que si la clé vaut true. */
export type Choix = { videos: boolean };
const NOM = 'aveni_choix', abonnes = new Set<() => void>();
let memoire: { brut: string; choix: Choix | null } = { brut: '', choix: null };

function lire(): Choix | null {
  const brut = document.cookie.split('; ').find(c => c.startsWith(`${NOM}=`))?.slice(NOM.length + 1) ?? '';
  if (brut !== memoire.brut) memoire = { brut, choix: brut ? { videos: brut === 'videos' } : null };
  return memoire.choix;
}
export function enregistrer(c: Choix) {
  document.cookie = `${NOM}=${c.videos ? 'videos' : 'aucun'}; path=/; max-age=${60 * 60 * 24 * 182}; samesite=lax${location.protocol === 'https:' ? '; secure' : ''}`;
  abonnes.forEach(f => f());
}
/** `undefined` : pas encore su (rendu serveur). `null` : jamais choisi. */
export const useChoix = () => useSyncExternalStore<Choix | null | undefined>(f => { abonnes.add(f); return () => abonnes.delete(f); }, lire, () => undefined);
