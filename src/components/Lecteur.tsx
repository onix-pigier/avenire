'use client';
import { useEffect, useState } from 'react';
import { useLangue } from '@/i18n/Contexte';

const A4 = { aspectRatio: '1100 / 1556' };
/** Une page en image. Elle réserve sa place au format A4, puis prend ses vraies proportions. */
function Page({ src, nom, pdf, premiere }: { src: string; nom: string; pdf: string; premiere: boolean }) {
  const { t } = useLangue(), [etat, setEtat] = useState<'attente' | 'la' | 'absente'>('attente');
  return (
    <li className={`relative mx-auto w-full max-w-[1100px] overflow-hidden rounded-xl bg-white ${etat === 'attente' ? 'animate-attente' : ''}`} style={etat === 'la' ? undefined : A4}>
      {etat === 'absente' ? <div className="grid size-full content-center justify-items-center gap-3 p-6 text-center"><p>{t.lecteur.absente}</p><a href={pdf} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center font-semibold text-bleu underline decoration-orange decoration-2 underline-offset-4">{t.lecteur.ouvrir}</a></div>
        /* Déjà en webp à la bonne taille : pas de passage par l'optimiseur. */
        : <img ref={i => { if (i?.complete && i.naturalWidth) setEtat('la'); }} src={src} alt={nom} loading={premiere ? 'eager' : 'lazy'} decoding="async" onLoad={() => setEtat('la')} onError={() => setEtat('absente')} className="block h-auto w-full" />}
    </li>);
}

/** Lecteur du navigateur sur ordinateur. Sur téléphone et tablette, où il ne s'affiche pas ou s'arrête à la première page, les pages défilent en images. */
export function Lecteur({ pdf, nom, images, mot }: { pdf: string; nom: string; images: string[]; mot: string }) {
  const { t } = useLangue(), [integre, setIntegre] = useState<boolean | null>(null);
  useEffect(() => setIntegre((navigator.pdfViewerEnabled && matchMedia('(pointer: fine)').matches) || !images.length), [images.length]);
  if (integre) return <div className="relative h-[88svh] overflow-hidden rounded-panneau bg-fond"><div role="status" aria-label={t.chargement} className="absolute inset-0 animate-attente bg-clair" /><iframe src={pdf} title={nom} className="relative size-full" /></div>;
  return <ol aria-label={nom} className={`grid gap-3 rounded-panneau bg-fond p-2.5 sm:p-5 ${integre === null ? 'pointer-fine:h-[88svh] pointer-fine:overflow-hidden' : ''}`}>{images.map((src, i) => <Page key={src} src={src} pdf={pdf} nom={`${nom}, ${mot} ${i + 1}`} premiere={!i} />)}</ol>;
}
