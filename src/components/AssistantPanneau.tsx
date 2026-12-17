'use client';
import { useEffect, useRef, useState, type Dispatch, type FormEvent, type SetStateAction } from 'react';
import { Lien, useLangue } from '@/i18n/Contexte';
import { Icone } from './ui';

type Lien_ = { nom: string; href: string };
export type Bulle = { role: 'user' | 'assistant'; content: string; liens?: Lien_[] };
/** Réponses des questions proposées : elles arrivent avec la page, le clic ne dépend donc d'aucun appel réseau. */
export type Suggestion = { question: string; reponse: string; liens: Lien_[] };

export function AssistantPanneau({ suggestions, fil, setFil, fermer }: { suggestions: Suggestion[]; fil: Bulle[]; setFil: Dispatch<SetStateAction<Bulle[]>>; fermer: (rendreFocus?: boolean) => void }) {
  const { l, t: { assistant: t } } = useLangue();
  const [attente, setAttente] = useState(false), [saisie, setSaisie] = useState('');
  const defile = useRef<HTMLDivElement>(null), champ = useRef<HTMLInputElement>(null);
  const posees = new Set(fil.filter(b => b.role === 'user').map(b => b.content)), restantes = suggestions.filter(s => !posees.has(s.question));

  useEffect(() => {
    if (matchMedia('(pointer: fine)').matches) champ.current?.focus();
    const touche = (e: KeyboardEvent) => { if (e.key === 'Escape') fermer(true); };
    addEventListener('keydown', touche); return () => removeEventListener('keydown', touche);
  }, [fermer]);
  useEffect(() => { defile.current?.scrollTo({ top: defile.current.scrollHeight, behavior: 'smooth' }); }, [fil, attente]);

  function proposer(s: Suggestion) { setFil(f => [...f, { role: 'user', content: s.question }, { role: 'assistant', content: s.reponse, liens: s.liens }]); }

  async function demander(e: FormEvent) {
    e.preventDefault(); const q = saisie.trim(); if (!q || attente) return;
    const suite: Bulle[] = [...fil, { role: 'user', content: q }];
    setFil(suite); setSaisie(''); setAttente(true);
    let r: Bulle;
    try {
      const d = await (await fetch('/api/assistant', { method: 'POST', signal: AbortSignal.timeout(25_000), headers: { 'content-type': 'application/json' }, body: JSON.stringify({ langue: l, messages: suite.map(({ role, content }) => ({ role, content })) }) })).json() as { reponse: string; liens: Lien_[] };
      r = { role: 'assistant', content: d.reponse, liens: d.liens };
    } catch { r = { role: 'assistant', content: t.echec, liens: [{ nom: 'Contact', href: '/contact' }] }; }
    setFil(f => [...f, r]); setAttente(false);
  }
  const bulle = 'w-fit whitespace-pre-line break-words rounded-[22px] px-4.5 py-3 leading-snug';

  return (
      <section id="assistant" role="dialog" aria-label={t.nom}
        className="fixed inset-x-3 bottom-[calc(160px+env(safe-area-inset-bottom))] z-45 flex h-[min(600px,calc(100svh-250px))] animate-surgir flex-col overflow-hidden rounded-tuile bg-white shadow-[0_24px_80px_#071d4966] sm:left-auto sm:w-105 nav:bottom-25 nav:right-6 nav:h-[min(660px,calc(100svh-240px))] max-nav:couche:bottom-2 max-nav:couche:right-22 max-nav:couche:h-[calc(100svh-16px)]">
        <header className="sombre flex items-center gap-3 bg-bleu p-4"><span className="grid size-12 place-items-center rounded-full bg-cobalt"><Icone nom="bulle" /></span><p className="leading-tight"><b className="text-lg font-semibold">{t.nom}</b><span className="block text-[15px] text-brume">{t.note}</span></p></header>
        <div ref={defile} aria-live="polite" className="flex flex-1 flex-col gap-2.5 overflow-y-auto overscroll-contain p-4">
          <p className={`${bulle} max-w-[88%] rounded-bl-md bg-fond`}>{t.bonjour}</p>
          {fil.map((b, i) => (
            <div key={i} className={`max-w-[88%] ${b.role === 'user' ? 'self-end' : ''}`}>
              <p className={`${bulle} ${b.role === 'user' ? 'rounded-br-md bg-bleu text-white' : 'rounded-bl-md bg-fond'}`}>{b.content}</p>
              {!!b.liens?.length && <p className="mt-2 flex flex-wrap gap-1.5">{b.liens.map(x => <Lien key={x.href + x.nom} href={x.href} onClick={() => fermer()} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-clair px-4 font-medium text-bleu transition-colors hover:bg-bleu hover:text-white">{x.nom}<Icone nom="avance" className="size-4" /></Lien>)}</p>}
            </div>))}
          {attente && <p aria-label={t.ecrit} className="flex w-max gap-1.5 rounded-[22px] rounded-bl-md bg-fond p-4.5">{[0, 1, 2].map(i => <i key={i} className="size-2 animate-bounce rounded-full bg-bleu" style={{ animationDelay: `${i * .12}s` }} />)}</p>}
          {!attente && restantes.length > 0 && <div role="group" aria-label={t.suggestions} className="mt-auto flex flex-col items-end gap-1.5 pt-4">{restantes.slice(0, fil.length ? 2 : 5).map(s => <button key={s.question} type="button" onClick={() => proposer(s)} className="min-h-11 rounded-full border-[1.5px] border-ciel px-4.5 text-left font-medium text-bleu transition-colors hover:border-bleu hover:bg-bleu hover:text-white">{s.question}</button>)}</div>}
        </div>
        <form onSubmit={demander} className="flex gap-2 border-t border-trait p-3">
          <input ref={champ} value={saisie} onChange={e => setSaisie(e.target.value)} maxLength={800} aria-label={t.question} placeholder={t.question} enterKeyHint="send" className="h-13 min-w-0 flex-1 rounded-full bg-fond px-5 outline-none placeholder:text-gris focus:shadow-[inset_0_0_0_2px_var(--color-bleu)]" />
          <button aria-label={t.envoyer} disabled={attente || !saisie.trim()} className="grid size-13 shrink-0 place-items-center rounded-full bg-orange text-nuit transition-colors hover:bg-bleu hover:text-white disabled:bg-clair disabled:text-gris"><Icone nom="avance" /></button>
        </form>
      </section>
  );
}
