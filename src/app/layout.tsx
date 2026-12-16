import '@fontsource-variable/host-grotesk';
import './globals.css';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Assistant } from '@/components/Assistant';
import { Nav } from '@/components/Nav';
import { Pied } from '@/components/Pied';
import { EN_LIGNE, URL_SITE } from '@/content/site';
import { media } from '@/lib/media';

export const metadata: Metadata = {
  metadataBase: new URL(URL_SITE),
  title: { default: 'AVENI-RE, le réassureur de proximité', template: '%s, AVENI-RE' },
  description: 'Première compagnie de réassurance à capitaux privés de la zone CIMA.',
  openGraph: { siteName: 'AVENI-RE', locale: 'fr_FR', type: 'website' },
  robots: EN_LIGNE ? undefined : { index: false, follow: false },
};
export const viewport: Viewport = { viewportFit: 'cover', themeColor: '#ffffff' };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr"><body>
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-3">Aller au contenu</a>
      {!EN_LIGNE && <p className="px-3 pt-1.5 text-center text-sm text-gris">Proposition de refonte, site non officiel</p>}
      <Nav logo={media('media/logo.png')} bandeau={!EN_LIGNE} />
      <main id="contenu">{children}</main>
      <Pied />
      <Assistant />
    </body></html>
  );
}
