import type { MetadataRoute } from 'next';
import { ACTUALITES } from '@/content/actualites';
import { BRANCHES, DOCUMENTS, MENU, URL_SITE } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', ...MENU.map(m => m.href), ...BRANCHES.map(b => `/souscription/${b.slug}`), '/groupe/mot-du-fondateur', '/groupe/gouvernance', '/drones', '/contact', '/mentions-legales', ...DOCUMENTS.map(d => `/finances/documents/${d.slug}`), ...ACTUALITES.map(a => `/actualites/${a.slug}`)].map(u => ({ url: URL_SITE + u }));
}
