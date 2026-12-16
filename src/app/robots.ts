import type { MetadataRoute } from 'next';
import { EN_LIGNE, URL_SITE } from '@/content/site';
export default function robots(): MetadataRoute.Robots { return EN_LIGNE ? { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: `${URL_SITE}/sitemap.xml` } : { rules: { userAgent: '*', disallow: '/' } }; }
