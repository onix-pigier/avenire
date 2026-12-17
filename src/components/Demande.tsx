'use client';
import { useSearchParams } from 'next/navigation';
import { useRef, useState, type FormEvent, type ReactNode } from 'react';
import { BRANCHES, type NomIcone } from '@/content/site';
import { Lien, useLangue } from '@/i18n/Contexte';
import { BoutonAction, Icone } from './ui';

const OBJETS = [['facultative', 'bouclier'], ['traite', 'journal'], ['visite', 'casque'], ['formation', 'ecole'], ['documents', 'balance']] as const satisfies readonly (readonly [string, NomIcone])[];
const saisie = 'mt-1.5 block h-14 w-full rounded-[16px] border-[1.5px] border-trait bg-white px-4 text-[17px] transition-colors hover:border-ciel focus:border-bleu focus-visible:outline-2 focus-visible:outline-offset-1 aria-invalid:border-[#b3400f]';

const Champ = ({ nom, libelle, note, erreur, children }: { nom: string; libelle: string; note?: string; erreur?: string; children: ReactNode }) => (
  <div className="min-w-0"><label htmlFor={nom} className="font-medium">{libelle}{note && <span className="font-normal text-gris"> ({note})</span>}</label>{children}{erreur && <p id={`e-${nom}`} className="mt-1 text-[15px] font-medium text-[#a83c0c]">{erreur}</p>}</div>
);

export function Demande({ noms }: { noms: Record<string, string> }) {
  const { l, t: { formulaire: t } } = useLangue(), p = useSearchParams(), voulu = p.get('objet');
  const [objet, setObjet] = useState<(typeof OBJETS)[number][0]>(OBJETS.find(o => o[0] === voulu)?.[0] ?? 'facultative');
  const [erreurs, setErreurs] = useState<Record<string, string>>({});
  const [etat, setEtat] = useState<{ envoi?: boolean; ok?: boolean; message?: string; reessai?: boolean }>({}), enCours = useRef(false), formulaire = useRef<HTMLFormElement>(null);
  const risque = objet === 'facultative' || objet === 'traite';

  async function envoyer(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (enCours.current) return; // un double clic n'envoie pas deux demandes
    const form = e.currentTarget, trouvees: Record<string, string> = {};
    for (const c of form.querySelectorAll<HTMLInputElement>('[name][required]')) if (!c.validity.valid || !c.value.trim()) trouvees[c.name] = c.value.trim() ? t.emailInvalide : t.requis;
    setErreurs(trouvees); setEtat({});
    const premiere = Object.keys(trouvees)[0]; if (premiere) { form.querySelector<HTMLElement>(`[name=${premiere}]`)?.focus(); return; }
    enCours.current = true; setEtat({ envoi: true });
    try {
      const r = await fetch('/api/demande', { method: 'POST', signal: AbortSignal.timeout(20_000), headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), objet, langue: l }) });
      const { message } = await r.json() as { message: string }; setEtat({ ok: r.ok, message, reessai: !r.ok && r.status !== 422 }); if (r.ok) form.reset();
    } catch (x) { setEtat({ ok: false, reessai: true, message: x instanceof DOMException && x.name === 'TimeoutError' ? t.delai : t.connexion }); }
    finally { enCours.current = false; }
  }
  const aria = (nom: string) => ({ id: nom, name: nom, 'aria-invalid': erreurs[nom] ? true : undefined, 'aria-describedby': erreurs[nom] ? `e-${nom}` : undefined, onInput: () => { if (erreurs[nom]) setErreurs(({ [nom]: _, ...reste }) => reste); } });

  if (etat.ok) return (
    <div role="status" className="jour grid min-h-130 content-center justify-items-center gap-4 rounded-panneau border border-trait bg-white p-8 text-center"><span className="grid size-18 place-items-center rounded-full bg-bleu text-white"><Icone nom="coche" className="size-9" /></span><p className="t-1 text-bleu">{t.envoye}</p><p className="max-w-[36ch] text-lg text-gris">{etat.message}</p><BoutonAction ton="contour" className="mt-2 text-bleu" onClick={() => setEtat({})}>{t.autre}</BoutonAction></div>);

  return (
    <form ref={formulaire} noValidate onSubmit={envoyer} aria-busy={etat.envoi} className="jour rounded-panneau border border-trait bg-white p-5 sm:p-8 lg:p-10">
      <h2 className="t-1 text-[clamp(26px,2.4vw,36px)] text-bleu">{t.titre}</h2>
      <fieldset className="mt-6"><legend className="mb-2.5 font-medium">{t.objet}</legend>
        <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">{OBJETS.map(([v, icone]) => { const on = objet === v; return (
          <label key={v} className={`relative flex min-h-15 cursor-pointer items-center gap-3 rounded-[16px] border-[1.5px] px-4 py-2.5 font-medium leading-tight transition-colors has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-bleu ${on ? 'border-bleu bg-bleu text-white' : 'border-trait hover:border-ciel hover:bg-fond'}`}><input type="radio" name="choix" checked={on} onChange={() => setObjet(v)} className="absolute opacity-0" /><Icone nom={icone} className={`size-[22px] ${on ? '' : 'text-bleu'}`} />{t.objets[v]}</label>); })}</div></fieldset>
      <div className="mt-7 grid gap-x-4 gap-y-5 sm:grid-cols-2">
        <Champ nom="nom" libelle={t.nom} erreur={erreurs.nom}><input {...aria('nom')} autoComplete="name" required maxLength={120} className={saisie} /></Champ>
        <Champ nom="societe" libelle={t.societe} erreur={erreurs.societe}><input {...aria('societe')} autoComplete="organization" required maxLength={120} className={saisie} /></Champ>
        <Champ nom="email" libelle={t.email} erreur={erreurs.email}><input {...aria('email')} type="email" autoComplete="email" required maxLength={160} className={saisie} /></Champ>
        <Champ nom="tel" libelle={t.tel} note={t.facultatif}><input {...aria('tel')} type="tel" autoComplete="tel" maxLength={40} className={saisie} /></Champ>
        <div className={risque ? '' : 'sm:col-span-2'}><Champ nom="pays" libelle={t.pays} erreur={erreurs.pays}><input {...aria('pays')} autoComplete="country-name" required maxLength={80} className={saisie} /></Champ></div>
        {risque && <Champ nom="branche" libelle={t.branche}><span className="relative block"><select {...aria('branche')} defaultValue={p.get('branche') ?? ''} className={`${saisie} appearance-none pr-12`}><option value="">{t.aPreciser}</option>{BRANCHES.map(b => <option key={b.slug} value={b.slug}>{noms[b.slug]}</option>)}</select><Icone nom="avance" className="pointer-events-none absolute right-4 top-1/2 size-5 -translate-y-1/2 rotate-90 text-bleu" /></span></Champ>}
        <div className="sm:col-span-2"><Champ nom="message" libelle={risque ? t.messageRisque : t.message} erreur={erreurs.message}><textarea {...aria('message')} rows={5} required maxLength={4000} placeholder={risque ? t.aideRisque : t.aide} className={`${saisie} h-auto min-h-36 resize-y py-3.5 placeholder:text-gris`} /></Champ></div>
      </div>
      <input name="site" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="mt-7 flex flex-wrap items-center justify-between gap-x-8 gap-y-4"><BoutonAction type="submit" occupe={etat.envoi}>{etat.envoi ? t.envoi : t.envoyer}</BoutonAction><p className="max-w-[36ch] text-[15px] leading-snug text-gris">{t.donnees} <Lien href="/mentions-legales#donnees" className="underline underline-offset-4">{t.savoir}</Lien></p></div>
      <div role="alert">{etat.message && <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-[16px] bg-[#fdeee6] px-5 py-4 text-[#8f330a]"><p className="max-w-[52ch] font-medium">{etat.message}</p>{etat.reessai && <button type="button" onClick={() => formulaire.current?.requestSubmit()} className="h-11 rounded-full bg-[#8f330a] px-5 font-semibold text-white transition-colors hover:bg-nuit">{t.reessayer}</button>}</div>}</div>
    </form>
  );
}
