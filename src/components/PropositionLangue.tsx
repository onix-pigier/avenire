'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useChemin, useLangue } from '@/i18n/Contexte';
import { adresse } from '@/i18n/langue';
import { preferee, retenir } from '@/lib/preference';

/** Message discret quand la page n'est pas dans la langue du visiteur. Jamais de redirection : il décide, et on ne redemande pas.
 *  Posé dans `(site)` seulement : une page introuvable n'a pas de version dans l'autre langue. */
export function PropositionLangue() {
  const { l, t: { proposition: t } } = useLangue(), chemin = useChemin(), [visible, setVisible] = useState(false), proposee = useRef(false), autre = l === 'fr' ? 'en' : 'fr';
  useEffect(() => {
    setVisible(false); if (proposee.current || preferee() !== autre) return;
    const d = setTimeout(() => { if (preferee() !== autre) return; proposee.current = true; setVisible(true); }, 1500); return () => clearTimeout(d);
  }, [autre, chemin]);
  if (!visible) return null;
  const choisir = (x: 'fr' | 'en') => { retenir(x); setVisible(false); };
  return (
    <section id="proposition-langue" lang={autre} aria-label={t.texte} className="fixed inset-x-4 top-24 z-35 animate-surgir rounded-tuile bg-white p-4 text-nuit shadow-[0_24px_80px_#071d4966] sm:left-auto sm:right-6 sm:w-100 sm:p-5 lg:top-32">
      <p role="status" className="text-lg font-semibold leading-snug tracking-tight text-bleu">{t.texte}</p>
      <div className="mt-3.5 flex flex-wrap gap-2 text-center font-semibold">
        <Link href={adresse(autre, chemin)} hrefLang={autre} onClick={() => choisir(autre)} className="grid h-12 flex-1 place-items-center whitespace-nowrap rounded-full bg-bleu px-5 text-white transition-colors duration-200 hover:bg-cobalt">{t.changer}</Link>
        <button type="button" onClick={() => choisir(l)} className="h-12 flex-1 whitespace-nowrap rounded-full px-5 text-bleu shadow-[inset_0_0_0_1.5px_var(--color-trait)] transition-colors duration-200 hover:bg-clair">{t.rester}</button>
      </div>
    </section>
  );
}
