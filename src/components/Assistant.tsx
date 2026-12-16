'use client';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Icone } from './ui';

type Bulle = { role: 'user' | 'assistant'; content: string; liens?: { nom: string; href: string }[] };
const ACCUEIL: Bulle = { role: 'assistant', content: 'Bonjour, je suis l’assistant automatique d’AVENI-RE. Que cherchez-vous ?' };
const IDEES = ['Quelle capacité en incendie ?', 'Placer une facultative', 'Où sont vos bureaux ?', 'Quelle est votre notation ?'];

export function Assistant() {
  const [ouvert, setOuvert] = useState(false), [fil, setFil] = useState<Bulle[]>([ACCUEIL]), [attente, setAttente] = useState(false), [saisie, setSaisie] = useState('');
  const bas = useRef<HTMLDivElement>(null), champ = useRef<HTMLInputElement>(null), bouton = useRef<HTMLButtonElement>(null);
  const fermer = () => { setOuvert(false); bouton.current?.focus(); };

  useEffect(() => { if (ouvert && matchMedia('(pointer: fine)').matches) champ.current?.focus(); }, [ouvert]);
  useEffect(() => { bas.current?.scrollTo({ top: bas.current.scrollHeight, behavior: 'smooth' }); }, [fil, attente]);

  async function demander(texte: string) {
    const q = texte.trim(); if (!q || attente) return;
    const suite: Bulle[] = [...fil, { role: 'user', content: q }];
    setFil(suite); setSaisie(''); setAttente(true);
    let r: Bulle;
    try {
      const d = await (await fetch('/api/assistant', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: suite.map(({ role, content }) => ({ role, content })) }) })).json() as { reponse: string; liens: Bulle['liens'] };
      r = { role: 'assistant', content: d.reponse, liens: d.liens };
    } catch { r = { role: 'assistant', content: 'La connexion a échoué. Réessayez, ou écrivez-nous.', liens: [{ nom: 'Contact', href: '/contact' }] }; }
    setFil([...suite, r]); setAttente(false);
  }

  return (<>
    <button ref={bouton} type="button" aria-expanded={ouvert} aria-controls="assistant" aria-label={ouvert ? 'Fermer l’assistant' : 'Ouvrir l’assistant'} onClick={() => setOuvert(!ouvert)} className="fixed bottom-[calc(80px+env(safe-area-inset-bottom))] right-3 z-45 grid size-13 place-items-center rounded-full border-2 border-white bg-bleu text-white shadow-[0_8px_24px_#071d4940] transition-colors duration-200 hover:bg-cobalt nav:bottom-5 nav:right-5">
      <motion.span animate={{ rotate: ouvert ? 135 : 0 }}><Icone nom={ouvert ? 'plus' : 'bulle'} className="size-6" /></motion.span>
    </button>
    <AnimatePresence>{ouvert && (
      <motion.section id="assistant" role="dialog" aria-label="Assistant AVENI-RE" onKeyDown={e => { if (e.key === 'Escape') fermer(); }} initial={{ opacity: 0, y: 24, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24, scale: .96 }} transition={{ type: 'spring', stiffness: 380, damping: 32 }}
        className="fixed inset-x-3 bottom-[calc(142px+env(safe-area-inset-bottom))] z-45 flex h-[min(560px,calc(100svh-190px))] origin-bottom-right flex-col overflow-hidden rounded-tuile bg-white shadow-[0_24px_70px_#071d4959] sm:left-auto sm:w-95 nav:bottom-21 nav:right-5 nav:h-[min(600px,calc(100svh-130px))]">
        <header className="sombre flex items-center gap-3 bg-bleu p-4 text-white"><span className="grid size-10 place-items-center rounded-xl bg-cobalt"><Icone nom="bulle" /></span><p className="leading-tight"><b className="font-[560]">Assistant AVENI-RE</b><span className="block text-sm text-[#d3def4]">Réponses automatiques, à confirmer avec l’équipe</span></p></header>
        <div ref={bas} aria-live="polite" className="flex flex-1 flex-col gap-2 overflow-y-auto overscroll-contain p-3">
          {fil.map((b, i) => (
            <div key={i} className={`max-w-[86%] ${b.role === 'user' ? 'self-end' : ''}`}>
              <p className={`whitespace-pre-line break-words rounded-[22px] px-4 py-3 text-base leading-snug ${b.role === 'user' ? 'rounded-br-md bg-bleu text-white' : 'rounded-bl-md bg-fond'}`}>{b.content}</p>
              {b.liens && <p className="mt-1.5 flex flex-wrap gap-1.5">{b.liens.map(l => <Link key={l.href + l.nom} href={l.href} onClick={() => { if (!matchMedia('(min-width: 1120px)').matches) setOuvert(false); }} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-clair px-4 text-[15px] font-medium text-bleu transition-colors hover:bg-bleu hover:text-white">{l.nom}<Icone nom="avance" className="size-4" /></Link>)}</p>}
            </div>))}
          {attente && <p aria-label="L’assistant écrit" className="flex w-max gap-1.5 rounded-[22px] rounded-bl-md bg-fond p-4">{[0, 1, 2].map(i => <motion.i key={i} animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: .8, delay: i * .12 }} className="size-2 rounded-full bg-bleu" />)}</p>}
          {fil.length === 1 && <div className="mt-auto flex flex-wrap gap-1.5 pt-3">{IDEES.map(t => <button key={t} type="button" onClick={() => demander(t)} className="min-h-11 rounded-full px-4 text-left text-[15px] shadow-[inset_0_0_0_1.5px_#c3cbd9] transition-colors hover:bg-clair">{t}</button>)}</div>}
        </div>
        <form onSubmit={(e: FormEvent) => { e.preventDefault(); demander(saisie); }} className="flex gap-2 p-3 pt-0">
          <input ref={champ} value={saisie} onChange={e => setSaisie(e.target.value)} maxLength={800} aria-label="Votre question" placeholder="Votre question" enterKeyHint="send" className="h-12 flex-1 rounded-full bg-fond px-5 text-base outline-none focus:shadow-[inset_0_0_0_2px_var(--color-bleu)]" />
          <button aria-label="Envoyer" disabled={attente || !saisie.trim()} className="grid size-12 place-items-center rounded-full bg-orange text-nuit transition-colors hover:bg-bleu hover:text-white disabled:bg-clair disabled:text-gris"><Icone nom="avance" /></button>
        </form>
      </motion.section>)}</AnimatePresence>
  </>);
}
