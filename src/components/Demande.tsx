'use client';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { BRANCHES } from '@/content/site';
import { BoutonEnvoi } from './ui';

const OBJETS = [['facultative', 'Une facultative'], ['traite', 'Un traité'], ['visite', 'Une visite de risque'], ['formation', 'Une formation'], ['documents', 'Les statuts et chartes']];
const champ = 'block rounded-[22px] bg-brume px-5 py-2.5 text-sm text-gris focus-within:shadow-[inset_0_0_0_2px_var(--color-bleu)]';
const saisie = 'block w-full bg-transparent py-1 text-[17px] text-noir outline-none';

export function Demande() {
  const p = useSearchParams(), voulu = p.get('objet') ?? '';
  const [objet, setObjet] = useState(OBJETS.some(o => o[0] === voulu) ? voulu : 'facultative');
  const [etat, setEtat] = useState<{ envoi: boolean; ok?: boolean; message?: string }>({ envoi: false });
  async function envoyer(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget; setEtat({ envoi: true });
    try {
      const r = await fetch('/api/demande', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), objet }) });
      const { message } = await r.json() as { message: string }; setEtat({ envoi: false, ok: r.ok, message }); if (r.ok) form.reset();
    } catch { setEtat({ envoi: false, ok: false, message: 'Connexion impossible. Rien n’est parti, réessayez.' }); }
  }
  const risque = objet === 'facultative' || objet === 'traite';
  return (
    <form onSubmit={envoyer} className="grid content-start gap-2 rounded-tuile bg-white p-4 text-noir lg:p-6.5">
      <fieldset className="mb-2.5"><legend className="mb-2.5 pl-1 text-xl font-[560] tracking-tight">Vous souhaitez</legend>
        <div className="flex flex-wrap gap-1.5">{OBJETS.map(([v, n]) => <label key={v} className="relative cursor-pointer"><input type="radio" name="choix" checked={objet === v} onChange={() => setObjet(v)} className="peer absolute opacity-0" />{objet === v && <motion.span layoutId="objet" className="absolute inset-0 rounded-full bg-noir" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}<span className={`relative flex h-11.5 items-center rounded-full px-4.5 text-base peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-orange ${objet === v ? 'text-white' : 'bg-brume'}`}>{n}</span></label>)}</div></fieldset>
      <AnimatePresence initial={false}>{risque && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><label className={champ}>Branche<select name="branche" defaultValue={p.get('branche') ?? ''} className={saisie}><option value="">À préciser</option>{BRANCHES.map(b => <option key={b.slug} value={b.slug}>{b.nom}</option>)}</select></label></motion.div>}</AnimatePresence>
      <label className={champ}>Nom et prénom<input name="nom" autoComplete="name" required maxLength={120} className={saisie} /></label>
      <label className={champ}>Compagnie ou cabinet<input name="societe" autoComplete="organization" required maxLength={120} className={saisie} /></label>
      <label className={champ}>E-mail professionnel<input name="email" type="email" autoComplete="email" required maxLength={160} className={saisie} /></label>
      <div className="grid gap-2 sm:grid-cols-2"><label className={champ}>Téléphone (facultatif)<input name="tel" type="tel" autoComplete="tel" maxLength={40} className={saisie} /></label><label className={champ}>Pays<input name="pays" autoComplete="country-name" required maxLength={80} className={saisie} /></label></div>
      <label className={champ}>{risque ? 'Nature du risque, capitaux assurés, échéance' : 'Votre message'}<textarea name="message" rows={4} required maxLength={4000} className={saisie} /></label>
      <input name="site" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <p className="px-1 pt-1 text-sm text-gris">Vos données servent à répondre à cette demande. <Link href="/mentions-legales#donnees" className="underline underline-offset-4">En savoir plus</Link></p>
      <div className="mt-2.5"><BoutonEnvoi disabled={etat.envoi}>{etat.envoi ? 'Envoi en cours' : 'Envoyer la demande'}</BoutonEnvoi></div>
      <p role="status" className={`px-1 font-[560] empty:hidden ${etat.ok ? 'text-vif' : 'text-[#a83c0c]'}`}>{etat.message}</p>
    </form>
  );
}
