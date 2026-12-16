import type { Article } from '@/content/actualites';
import { media } from '@/lib/media';
import { Tuile } from './ui';

/** Photo si elle est dans public/media, sinon composition sobre aux couleurs du logo. */
export function Visuel({ article, i }: { article: Article; i: number }) {
  const src = media(article.image && `media/${article.image}`), g = i % 2;
  return src ? <img src={src} alt="" loading="lazy" className="size-full object-cover" />
    : <svg viewBox="0 0 340 170" preserveAspectRatio="xMidYMid slice" aria-hidden className="size-full"><path d="M0 0h340v170H0z" fill="#e6ecf6" /><circle cx={g ? 80 : 260} cy="190" r="130" fill="#a9bfe8" /><circle cx={g ? 290 : 60} cy="230" r="150" fill="#0c2f70" /><circle cx={g ? 120 : 220} cy="52" r="9" fill="#eb6d32" /></svg>;
}
export const CarteActu = ({ article, i, className = '' }: { article: Article; i: number; className?: string }) => (
  <Tuile fond="blanc" href={`/actualites/${article.slug}`} className={`p-0! ${className}`}>
    <div className="h-38 overflow-hidden"><Visuel article={article} i={i} /></div>
    <div className="grid gap-1 p-5"><time dateTime={article.date} className="text-sm text-gris">{article.dateTexte}</time><h3 className="t-2 text-bleu group-hover:underline group-hover:decoration-orange group-hover:decoration-2 group-hover:underline-offset-4">{article.titre}</h3></div>
  </Tuile>
);
