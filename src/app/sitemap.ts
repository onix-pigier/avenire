import type { MetadataRoute } from 'next';
import { ACTUALITES } from '@/content/actualites';
import { BRANCHES, DOCUMENTS, MENU, URL_SITE } from '@/content/site';
import { LANGUES, adresse } from '@/i18n/langue';

const PAGES: [string, string?][] = [...MENU.map(m => [m.href] as [string]), ...BRANCHES.map(b => [`/souscription/${b.slug}`] as [string]), ['/a-propos/mot-du-fondateur'], ['/a-propos/gouvernance'], ['/drones'], ['/contact'], ['/mentions-legales'], ['/cookies'], ['/documents'], ...DOCUMENTS.map(d => [`/documents/${d.slug}`] as [string]), ...ACTUALITES.map(a => [`/actualites/${a.slug}`, a.date] as [string, string])];
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap(([p, modifie]) => LANGUES.map(l => ({ url: URL_SITE + adresse(l, p), lastModified: modifie, alternates: { languages: { fr: URL_SITE + adresse('fr', p), en: URL_SITE + adresse('en', p), 'x-default': URL_SITE + adresse('fr', p) } } })));
}
