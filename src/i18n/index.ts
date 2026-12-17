import 'server-only';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BRANCHES, EN_LIGNE } from '@/content/site';
import { en } from './en';
import { fr, type Dico } from './fr';
import { adresse, estLangue, nombre, unite, type Langue } from './langue';

export * from './langue';
export const dico = (l: Langue): Dico => ({ fr, en })[l];
export type Parametres<T = object> = { params: Promise<{ lang: string } & T> };

/** Langue d'une page, lue dans l'adresse. Un fichier absent de /public (`/logo.png`) arrive ici comme une langue inconnue : 404, pas la page d'accueil. */
export async function langueDe(params: Promise<{ lang: string }>): Promise<Langue> { const { lang } = await params; if (!estLangue(lang)) notFound(); return lang; }

/** Les branches avec leurs textes et leurs montants écrits dans la bonne langue. */
export const branches = (l: Langue) => BRANCHES.map(b => ({ ...b, ...dico(l).branches[b.slug], montantTexte: nombre(l, b.montant), unite: unite(l, b.montant) }));
export type Branche = ReturnType<typeof branches>[number];

/** Métadonnées d'une page : titre, description, adresse canonique, version dans l'autre langue, aperçu de partage. */
export function meta(l: Langue, chemin: string, titre: string, description: string, image?: string | null): Metadata {
  const complet = chemin === '/' ? dico(l).meta.titre : `${titre} | AVENI-RE`;
  const images = [{ url: image ?? `/partage-${l}.jpg`, ...(image ? {} : { width: 1200, height: 630, type: 'image/jpeg' }), alt: complet }];
  return {
    title: { absolute: complet }, description,
    alternates: { canonical: adresse(l, chemin), languages: { fr: adresse('fr', chemin), en: adresse('en', chemin), 'x-default': adresse('fr', chemin) } },
    openGraph: { title: complet, description, url: adresse(l, chemin), siteName: 'AVENI-RE', type: 'website', locale: l === 'fr' ? 'fr_FR' : 'en_GB', alternateLocale: l === 'fr' ? 'en_GB' : 'fr_FR', images },
    twitter: { card: 'summary_large_image', title: complet, description, images: images.map(i => i.url) },
    robots: EN_LIGNE ? undefined : { index: false, follow: false },
  };
}
