import { NextResponse, type NextRequest } from 'next/server';
import { COOKIE_LANGUE } from '@/lib/preference';
import { REDIRECTIONS, SUPPRIMEES } from '@/content/anciennes-urls';

/** Aiguillage : langues, anciennes adresses, maintenance. Le français est servi à la racine, l'anglais sous /en. */
export function proxy(req: NextRequest) {
  let chemin = req.nextUrl.pathname;
  try { chemin = decodeURIComponent(chemin); } catch { /* adresse mal encodée : on la laisse telle quelle */ }
  const anglais = chemin === '/en' || chemin.startsWith('/en/'), l = anglais ? 'en' : 'fr';
  const vers = (p: string) => { const u = req.nextUrl.clone(); u.pathname = p; return u; };

  if (process.env.MAINTENANCE === '1') return NextResponse.rewrite(vers(`/${l}/maintenance`), { status: 503, headers: { 'retry-after': '3600', 'cache-control': 'no-store' } });
  if (chemin === '/fr' || chemin.startsWith('/fr/')) return NextResponse.redirect(vers(chemin.slice(3) || '/'), 308);
  if (anglais) { const ancienne = REDIRECTIONS[chemin.slice(3)]; return ancienne ? NextResponse.redirect(vers(`/en${ancienne}`), 301) : NextResponse.next(); }
  // Arrivée sur l'accueil d'un visiteur qui a déjà choisi l'anglais. Un robot n'a pas de cookie : il voit toujours le français.
  // Un clic sur le logo depuis une page française ne compte pas comme une arrivée.
  if (chemin === '/' && req.cookies.get(COOKIE_LANGUE)?.value === 'en' && req.headers.get('sec-fetch-dest') === 'document' && req.headers.get('sec-fetch-site') !== 'same-origin')
    return NextResponse.redirect(vers('/en'), { status: 307, headers: { 'cache-control': 'private, no-store' } });
  if (REDIRECTIONS[chemin]) return NextResponse.redirect(vers(REDIRECTIONS[chemin]), 301);
  if (SUPPRIMEES.has(chemin)) return NextResponse.rewrite(vers('/fr/supprimee'), { status: 410 });
  return NextResponse.rewrite(vers(`/fr${chemin === '/' ? '' : chemin}`));
}

export const config = { matcher: ['/((?!_next|api|marque|photos|evenements|pdf|.*\\.(?:png|jpg|webp|pdf|svg|ico|xml|txt|js|html|webmanifest|woff2)$).*)'] };
