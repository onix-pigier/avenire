import { ACTUALITES, enLangue, type Article } from '@/content/actualites';
import type { Langue } from '@/i18n';
import { Lien } from '@/i18n/Contexte';
import { media } from '@/lib/media';
import { Icone, Photo } from './ui';

/** Vraie photo de l'événement si elle est dans public/evenements, sinon photo d'illustration. */
export const photoDe = (a: Article) => media(a.image && `evenements/${a.image}`);
export const Visuel = ({ article, tailles, priorite }: { article: ReturnType<typeof enLangue>; tailles?: string; priorite?: boolean }) => { const src = photoDe(article); return <Photo {...(src ? { src, alt: article.altTexte ?? article.titre } : { nom: article.photo })} tailles={tailles} priorite={priorite} />; };

/** La première actualité est grande, avec son titre dans une encoche. Les suivantes sont en liste. */
export function Une({ l, nombre = 4 }: { l: Langue; nombre?: number }) {
  const [a, ...suite] = ACTUALITES.slice(0, nombre).map(x => enLangue(x, l));
  return (
    <div className="grid gap-3 lg:grid-cols-[1.15fr_1fr]">
      <Lien href={`/actualites/${a.slug}`} className="group relative block min-h-110 lg:min-h-140">
        <div className="absolute inset-0 overflow-hidden rounded-panneau"><div className="absolute inset-0 transition-transform duration-700 ease-calme group-hover:scale-[1.03]"><Visuel article={a} tailles="(min-width:1024px) 55vw, 100vw" /></div></div>
        <div className="absolute bottom-0 left-0 max-w-[88%] rounded-tr-panneau bg-white pr-7 pt-6"><svg viewBox="0 0 32 32" aria-hidden className="absolute bottom-[calc(100%-1px)] left-0 size-8 fill-white"><path d="M0 0v32h32A32 32 0 0 1 0 0z" /></svg><svg viewBox="0 0 32 32" aria-hidden className="absolute bottom-0 left-[calc(100%-1px)] size-8 fill-white"><path d="M0 0v32h32A32 32 0 0 1 0 0z" /></svg>
          <time dateTime={a.date} className="text-gris">{a.dateTexte}</time><h3 className="t-1 mt-1.5 text-[clamp(26px,2.6vw,40px)] text-bleu">{a.titre}</h3></div>
      </Lien>
      <ul className="grid gap-3">{suite.map(x => <li key={x.slug}><Lien href={`/actualites/${x.slug}`} className="group flex h-full items-center gap-4 rounded-tuile bg-fond p-3 transition-colors hover:bg-clair sm:gap-6"><span className="relative block aspect-square w-28 shrink-0 overflow-hidden rounded-[18px] sm:w-40"><Visuel article={x} tailles="180px" /></span><span className="py-2 pr-2"><time dateTime={x.date} className="text-[15px] text-gris">{x.dateTexte}</time><h3 className="t-2 mt-1 text-bleu">{x.titre}</h3></span><Icone nom="fleche" className="ml-auto mr-3 size-6 text-bleu transition-transform duration-300 group-hover:rotate-45 max-sm:hidden" /></Lien></li>)}</ul>
    </div>
  );
}
export const CarteActu = ({ article, l, className = '' }: { article: Article; l: Langue; className?: string }) => { const a = enLangue(article, l); return (
  <Lien href={`/actualites/${a.slug}`} className={`group flex flex-col rounded-tuile bg-fond p-3 transition-colors hover:bg-clair sm:col-span-3 ${className}`}>
    <span className="relative block aspect-[16/10] overflow-hidden rounded-[20px]"><Visuel article={a} tailles="(min-width:1024px) 33vw, 100vw" /></span>
    <span className="p-3 pt-5"><time dateTime={a.date} className="text-[15px] text-gris">{a.dateTexte}</time><h3 className="t-2 mt-1 text-bleu">{a.titre}</h3></span>
  </Lien>); };
