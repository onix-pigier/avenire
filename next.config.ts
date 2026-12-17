import type { NextConfig } from 'next';

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // `next dev` refuse ses scripts à tout autre hôte que localhost : la page s'affiche, mais aucun bouton ne répond.
  // On ouvre aux tunnels de test et au réseau local (téléphone). Sans effet sur `next start`.
  allowedDevOrigins: ['*.ngrok-free.dev', '*.ngrok-free.app', '*.ngrok.app', '*.ngrok.dev', '*.ngrok.io', '*.trycloudflare.com', '192.168.*.*', '10.*.*.*'],
  // WebP seul : encoder la même photo en AVIF prend vingt fois plus de temps au premier affichage, pour 25 Ko de moins.
  images: { formats: ['image/webp'], minimumCacheTTL: 60 * 60 * 24 * 31, deviceSizes: [420, 640, 828, 1080, 1440, 1920, 2560] },
  // Le client devinerait la route de /cookies à partir de /[lang] : adresses françaises sans préfixe obligent, on lui interdit de deviner.
  experimental: { optimisticRouting: false },
  headers: async () => [{
    source: '/:path*',
    headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'SAMEORIGIN' }, // SAMEORIGIN : le lecteur de PDF est une iframe du site
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      ...(process.env.NEXT_PUBLIC_EN_LIGNE === '1' ? [] : [{ key: 'X-Robots-Tag', value: 'noindex' }]), // couvre aussi les PDF et les images
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    ],
  }, {
    // Fichiers de /public qui changent rarement : sans cette ligne, le navigateur les redemande à chaque visite.
    source: '/:dossier(globe|marque|pdf)/:fichier*', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
  }],
};

export default config;
