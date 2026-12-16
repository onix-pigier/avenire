import type { Article } from '@/content/actualites';
import { media } from '@/lib/media';
import { Encoche, Rond, Tuile, type Fond } from './ui';

const FONDS: Fond[] = ['bleu', 'clair', 'peche', 'noir', 'clair'];
const FORMES = [['#eb6d32', '#fff', '#0a0f1c'], ['#2460dc', '#eb6d32', '#0c2f70'], ['#2460dc', '#fff', '#eb6d32'], ['#2460dc', '#ffd8c4', '#0c2f70'], ['#eb6d32', '#ffd8c4', '#2460dc']];

/** Photo si elle est dans public/media, sinon composition dessinée. */
export function Visuel({ article, i, className = '' }: { article: Article; i: number; className?: string }) {
  const src = media(article.image && `media/${article.image}`), [f, a, b] = FORMES[i % FORMES.length], g = i % 2;
  return src ? <img src={src} alt="" loading="lazy" className={`size-full object-cover ${className}`} />
    : <svg viewBox="0 0 340 230" preserveAspectRatio="xMidYMid slice" aria-hidden className={`size-full ${className}`}><path d="M0 0h340v230H0z" fill={f} /><circle cx={g ? 250 : 130} cy={g ? 150 : 160} r="110" fill={a} /><circle cx={g ? 110 : 290} cy="300" r="190" fill={b} /></svg>;
}
export const CarteActu = ({ article, i, className = '' }: { article: Article; i: number; className?: string }) => (
  <Tuile fond={FONDS[i % FONDS.length]} href={`/actualites/${article.slug}`} className={`min-h-105 p-0! ${className}`}>
    <div className="relative h-60 overflow-hidden"><Visuel article={article} i={i} /><Encoche coin="haut-droite"><Rond className="bg-noir text-white" /></Encoche></div>
    <div className="mt-auto grid gap-2.5 p-6"><time dateTime={article.date} className="text-[15px] opacity-85">{article.dateTexte}</time><h3 className="t-2 text-[25px]">{article.titre}</h3></div>
  </Tuile>
);
