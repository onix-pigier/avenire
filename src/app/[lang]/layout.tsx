import '../globals.css';
import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import type { ReactNode } from 'react';
import { Assistant } from '@/components/Assistant';
import { Progression } from '@/components/Chargement';
import { Cookies } from '@/components/Cookies';
import { Donnees } from '@/components/Donnees';
import { HorsLigne } from '@/components/HorsLigne';
import { Logo } from '@/components/Logo';
import { Nav } from '@/components/Nav';
import { Ouverture } from '@/components/Ouverture';
import { Pied } from '@/components/Pied';
import { EN_LIGNE, URL_SITE } from '@/content/site';
import { LANGUES, dico, langueDe, type Parametres } from '@/i18n';
import { Langues } from '@/i18n/Contexte';
import { media } from '@/lib/media';
import { suggestions } from '@/lib/savoir';
import { compagnie } from '@/lib/seo';

const police = localFont({ src: '../polices/host-grotesk.woff2', weight: '300 800', display: 'swap', variable: '--police', adjustFontFallback: 'Arial' });

export const generateStaticParams = () => LANGUES.map(lang => ({ lang }));
export async function generateMetadata({ params }: Parametres): Promise<Metadata> {
  const m = dico(await langueDe(params)).meta;
  return { metadataBase: new URL(URL_SITE), title: m.titre, description: m.description, applicationName: 'AVENI-RE', robots: EN_LIGNE ? undefined : { index: false, follow: false } };
}
export const viewport: Viewport = { viewportFit: 'cover', themeColor: '#ffffff' };

// Avant le premier affichage : pas d'écran d'ouverture si la visite est déjà commencée ou si le visiteur limite les animations.
const DEJA = `try{if(sessionStorage.getItem('ouvert')||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('deja')}catch(e){}`;

export default async function Layout({ children, params }: { children: ReactNode } & Parametres) {
  const l = await langueDe(params), t = dico(l), logo = media('marque/logo.png');
  return (
    <html lang={l} className={police.variable} suppressHydrationWarning><body>
      <script dangerouslySetInnerHTML={{ __html: DEJA }} />
      <Langues l={l} t={t.commun}>
        <Ouverture nom={t.commun.chargement}><Logo src={logo} className="h-24" /></Ouverture>
        <Progression />
        <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-3">{t.commun.nav.contenu}</a>
        <Nav logo={logo} />
        <main id="contenu">{children}</main>
        <Pied l={l} />
        <Assistant suggestions={suggestions(l)} />
        <Cookies /><HorsLigne />
      </Langues>
      <Donnees d={compagnie(l)} />
    </body></html>
  );
}
