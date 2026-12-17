import type { MetadataRoute } from 'next';
import { EN_LIGNE, URL_SITE } from '@/content/site';
/** Hors ligne officielle, c'est la balise « noindex » de chaque page (et l'en-tête de next.config.ts) qui tient Google à l'écart.
 *  Tout interdire ici empêcherait de la lire, et priverait LinkedIn et Facebook de l'aperçu du lien. */
export default function robots(): MetadataRoute.Robots { return { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, ...(EN_LIGNE && { sitemap: `${URL_SITE}/sitemap.xml` }) }; }
