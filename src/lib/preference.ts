import { estLangue, type Langue } from '@/i18n/langue';

/** Langue choisie par le visiteur : bouton EN/FR ou message de langue. Retenue six mois, lue aussi par `proxy.ts` pour l'arrivée sur l'accueil. */
export const COOKIE_LANGUE = 'aveni_langue';
export function retenir(l: Langue) { document.cookie = `${COOKIE_LANGUE}=${l}; path=/; max-age=${60 * 60 * 24 * 182}; samesite=lax${location.protocol === 'https:' ? '; secure' : ''}`; }

/** Le choix du visiteur, sinon la première langue de son navigateur que le site parle. Ni l'une ni l'autre : `undefined`, on ne propose rien. */
export function preferee(): Langue | undefined {
  const choix = document.cookie.split('; ').find(c => c.startsWith(`${COOKIE_LANGUE}=`))?.slice(COOKIE_LANGUE.length + 1);
  return estLangue(choix) ? choix : navigator.languages.map(x => x.slice(0, 2).toLowerCase()).find(estLangue);
}
