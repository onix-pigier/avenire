export const LANGUES = ['fr', 'en'] as const;
export type Langue = (typeof LANGUES)[number];
export const estLangue = (v: unknown): v is Langue => LANGUES.includes(v as Langue);

/** Le français vit à la racine, l'anglais sous /en : les adresses françaises ne changent pas. */
export const adresse = (l: Langue, href: string) => (l === 'fr' || !href.startsWith('/') ? href : href === '/' ? '/en' : `/en${href}`);

/** Chemin sans préfixe de langue. Le serveur voit /fr/..., le navigateur voit /... : les deux donnent le même résultat. */
export const sansLangue = (chemin: string) => chemin.replace(/^\/(fr|en)(?=\/|$)/, '') || '/';

const regle = { fr: 'fr-FR', en: 'en-GB' } as const;
export const nombre = (l: Langue, n: number) => n.toLocaleString(regle[l]);
export const date = (l: Langue, iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString(regle[l], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const unite = (l: Langue, n: number) => (l === 'en' ? 'billion' : n >= 2 ? 'milliards' : 'milliard');
