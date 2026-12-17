'use client';
import NextImage from 'next/image';
import { useState } from 'react';
import type { Photo } from '@/content/site';
import { useLangue } from '@/i18n/Contexte';
import { Icone } from './ui';

/** Photo qui remplit son cadre. Elle bat pendant l'attente, s'arrête dès qu'elle est là, et le dit si elle manque. */
export function ImageCadre({ src, nom, alt, tailles, priorite, nuit, cadrage }: { src?: string; nom?: Photo; alt?: string; tailles: string; priorite: boolean; nuit: boolean; cadrage?: string }) {
  const { t } = useLangue(), [etat, setEtat] = useState<'attente' | 'la' | 'absente'>('attente'), texte = alt ?? (nom ? t.photos[nom] : '');
  if (etat === 'absente') return <div role={texte ? 'img' : undefined} aria-label={texte || undefined} aria-hidden={!texte || undefined} className={`absolute inset-0 grid place-items-center ${nuit ? 'text-cobalt' : 'text-ciel'}`}><Icone nom="photo" className="size-14 stroke-[1.2]" /></div>;
  return <>
    {etat === 'attente' && <div aria-hidden className={`absolute inset-0 animate-attente ${nuit ? 'bg-bleu' : 'bg-ciel'}`} />}
    <NextImage src={src ?? `/photos/${nom}.jpg`} alt={texte} fill sizes={tailles} preload={priorite} fetchPriority={priorite ? 'high' : undefined} onLoad={() => setEtat('la')} onError={() => setEtat('absente')} className="object-cover" style={cadrage ? { objectPosition: cadrage } : undefined} />
  </>;
}
