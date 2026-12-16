import { NextResponse, type NextRequest } from 'next/server';
import { REDIRECTIONS, SUPPRIMEES } from '@/content/anciennes-urls';

export function proxy(req: NextRequest) {
  let chemin = req.nextUrl.pathname;
  try { chemin = decodeURIComponent(chemin); } catch { /* adresse mal encodée : on la laisse telle quelle */ }
  const cible = REDIRECTIONS[chemin];
  if (cible) return NextResponse.redirect(new URL(cible, req.url), 301);
  if (SUPPRIMEES.has(chemin)) return new NextResponse('Cette page n’existe plus.', { status: 410, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  return NextResponse.next();
}

export const config = { matcher: ['/((?!_next|api|media|.*\\.(?:png|jpg|pdf|svg|ico|xml|txt|woff2)$).*)'] };
