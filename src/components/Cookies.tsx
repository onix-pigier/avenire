'use client';
import dynamic from 'next/dynamic';
import { useCallback, useEffect, useState } from 'react';
import { useLangue } from '@/i18n/Contexte';
import { useChoix } from '@/lib/consentement';

const Panneau = dynamic(() => import('./CookiesPanneau').then(p => p.CookiesPanneau), { ssr: false });
const OUVRIR = 'aveni:cookies';
export const GererCookies = ({ className }: { className?: string }) => <button type="button" onClick={() => dispatchEvent(new Event(OUVRIR))} className={className}>{useLangue().t.cookies.gerer}</button>;

/** Le bandeau n'est téléchargé que pour un visiteur qui n'a pas encore choisi, ou qui rouvre ses choix. Il attend que le message de langue soit réglé : un seul message à la fois. */
export function Cookies() {
  const choix = useChoix(), [force, setForce] = useState(false), [pret, setPret] = useState(false), fermer = useCallback(() => setForce(false), []);
  useEffect(() => { const d = setTimeout(() => setPret(true), 1800), f = () => setForce(true); addEventListener(OUVRIR, f); return () => { clearTimeout(d); removeEventListener(OUVRIR, f); }; }, []);
  return force || (pret && choix === null) ? <Panneau key={String(force)} ouvertParLeVisiteur={force} videosAcceptees={!!choix?.videos} fermer={fermer} /> : null;
}
