'use client';
import dynamic from 'next/dynamic';
import { useCallback, useRef, useState } from 'react';
import { useLangue } from '@/i18n/Contexte';
import type { Bulle, Suggestion } from './AssistantPanneau';
import { Icone } from './ui';

// Le panneau se télécharge quand le visiteur s'approche du bouton, pas avec chaque page.
const charger = () => import('./AssistantPanneau').then(p => p.AssistantPanneau);
const Attente = () => <div role="status" aria-label={useLangue().t.chargement} className="fixed bottom-[calc(160px+env(safe-area-inset-bottom))] right-3 z-45 h-40 w-[min(420px,calc(100vw-24px))] animate-attente rounded-tuile bg-clair nav:bottom-25 nav:right-6" />;
const Panneau = dynamic(charger, { ssr: false, loading: Attente });

export function Assistant({ suggestions }: { suggestions: Suggestion[] }) {
  const { t: { assistant: t } } = useLangue(), bouton = useRef<HTMLButtonElement>(null);
  const [ouvert, setOuvert] = useState(false), [fil, setFil] = useState<Bulle[]>([]);
  const fermer = useCallback((rendreFocus?: boolean) => { setOuvert(false); if (rendreFocus) bouton.current?.focus(); }, []);
  return (<>
    <button ref={bouton} type="button" aria-expanded={ouvert} aria-controls={ouvert ? 'assistant' : undefined} aria-label={ouvert ? t.fermer : t.ouvrir} onPointerEnter={charger} onFocus={charger} onClick={() => setOuvert(!ouvert)} className="[body:has(#menu-plus)_&]:hidden fixed bottom-[calc(90px+env(safe-area-inset-bottom))] right-4 z-45 grid size-14 place-items-center rounded-full border-3 border-white bg-bleu text-white shadow-[0_10px_30px_#071d4959] transition-colors duration-200 hover:bg-cobalt sm:size-15 nav:bottom-6 nav:right-6 max-nav:couche:bottom-[calc(12px+env(safe-area-inset-bottom))]">
      <Icone nom={ouvert ? 'croix' : 'bulle'} className="size-6" />
    </button>
    {ouvert && <Panneau {...{ suggestions, fil, setFil, fermer }} />}
  </>);
}
