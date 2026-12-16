'use client';
import { useEffect, useState } from 'react';
import { useLangue } from '@/i18n/Contexte';

/** Lecteur du navigateur sur ordinateur. Sur téléphone et tablette, où il ne s'affiche pas ou s'arrête à la première page, les pages défilent en images. */
export function Lecteur({ pdf, nom, images, mot }: { pdf: string; nom: string; images: string[]; mot: string }) {
  const { t } = useLangue(), [integre, setIntegre] = useState<boolean | null>(null);
  useEffect(() => setIntegre((navigator.pdfViewerEnabled && matchMedia('(pointer: fine)').matches) || !images.length), [images.length]);
  if (integre) return <div className="relative h-[88svh] overflow-hidden rounded-panneau bg-fond"><div role="status" aria-label={t.chargement} className="absolute inset-0 animate-attente bg-clair" /><iframe src={pdf} title={nom} className="relative size-full" /></div>;
  return (
    <ol aria-label={nom} className="grid gap-3 rounded-panneau bg-fond p-2.5 sm:p-5">{images.map((src, i) => (
      <li key={src} className="relative mx-auto min-h-60 w-full max-w-[1100px] overflow-hidden rounded-xl bg-white">{/* Déjà en webp à la bonne taille : pas de passage par l'optimiseur */}<img src={src} alt={`${nom}, ${mot} ${i + 1}`} loading={i ? 'lazy' : 'eager'} decoding="async" className="block h-auto w-full" /></li>))}</ol>
  );
}
