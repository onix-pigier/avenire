'use client';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Lien, useLangue } from '@/i18n/Contexte';
import { enregistrer, useChoix } from '@/lib/consentement';
import { Icone } from './ui';

const OUVRIR = 'aveni:cookies';
export const GererCookies = ({ className }: { className?: string }) => <button type="button" onClick={() => dispatchEvent(new Event(OUVRIR))} className={className}>{useLangue().t.cookies.gerer}</button>;

export function Cookies() {
  const { t } = useLangue(), c = t.cookies, choix = useChoix(), titre = useRef<HTMLHeadingElement>(null);
  const [force, setForce] = useState(false), [detail, setDetail] = useState(false), [videos, setVideos] = useState(false), [pret, setPret] = useState(false);
  useEffect(() => { const d = setTimeout(() => setPret(true), 1800); const f = () => { setForce(true); setDetail(true); setTimeout(() => titre.current?.focus(), 60); }; addEventListener(OUVRIR, f); return () => { clearTimeout(d); removeEventListener(OUVRIR, f); }; }, []);
  useEffect(() => setVideos(!!choix?.videos), [choix]);
  const choisir = (v: boolean) => { enregistrer({ videos: v }); setForce(false); setDetail(false); };
  const visible = force || (pret && choix === null);
  const bouton = 'h-13 flex-1 whitespace-nowrap rounded-full px-5 font-semibold transition-colors duration-200';
  return (
    <AnimatePresence>{visible && (
      <motion.section aria-labelledby="titre-cookies" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 32 }}
        className="fixed inset-x-3 bottom-3 z-50 max-h-[calc(100svh-24px)] overflow-y-auto rounded-tuile bg-white p-5 shadow-[0_24px_80px_#071d4966] sm:right-auto sm:w-115 lg:bottom-auto lg:left-auto lg:right-6 lg:top-32 lg:max-h-[calc(100svh-150px)] lg:p-7">
        <h2 id="titre-cookies" ref={titre} tabIndex={-1} className="t-2 flex items-center gap-3 text-bleu outline-none"><span className="grid size-11 place-items-center rounded-full bg-clair"><Icone nom="cookie" /></span>{c.titre}</h2>
        <p className="mt-3 leading-snug text-gris">{c.texte} <Lien href="/cookies" className="font-medium text-bleu underline underline-offset-4">{c.page}</Lien></p>
        {detail && <div className="mt-4 grid gap-2">
          <p className="rounded-[18px] bg-fond p-4 leading-snug"><span className="flex justify-between gap-4 font-semibold">{c.necessaires}<span className="font-normal text-gris">{c.toujours}</span></span><span className="mt-1 block text-[15px] text-gris">{c.necessairesTexte}</span></p>
          <label className="block cursor-pointer rounded-[18px] bg-fond p-4 leading-snug"><span className="flex items-center justify-between gap-4 font-semibold">{c.videos}<span className="relative"><input type="checkbox" role="switch" checked={videos} onChange={e => setVideos(e.target.checked)} className="peer absolute inset-0 size-full cursor-pointer opacity-0" /><span className="block h-8 w-14 rounded-full bg-gris p-1 transition-colors after:block after:size-6 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-bleu peer-checked:after:translate-x-6 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-bleu" /></span></span><span className="mt-1 block text-[15px] text-gris">{c.videosTexte}</span></label>
        </div>}
        <div className="mt-5 flex flex-wrap gap-2">
          <button type="button" onClick={() => choisir(false)} className={`${bouton} bg-bleu text-white hover:bg-cobalt`}>{c.refuser}</button><button type="button" onClick={() => choisir(true)} className={`${bouton} bg-bleu text-white hover:bg-cobalt`}>{c.accepter}</button>
          <button type="button" onClick={() => (detail ? choisir(videos) : setDetail(true))} className={`${bouton} basis-full text-bleu shadow-[inset_0_0_0_1.5px_var(--color-trait)] hover:bg-clair`}>{detail ? c.enregistrer : c.choisir}</button>
        </div>
      </motion.section>)}</AnimatePresence>
  );
}
