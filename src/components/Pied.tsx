import Link from 'next/link';
import { CONTACT, EN_LIGNE, RESEAUX } from '@/content/site';
import { Bouton } from './ui';

const COLONNES = [
  { titre: 'Métier', liens: [['Souscription', '/souscription'], ['Assistance technique', '/assistance-technique'], ['Assurer un drone', '/drones'], ['Contact', '/contact']] },
  { titre: 'Compagnie', liens: [['Groupe', '/groupe'], ['Mot du fondateur', '/groupe/mot-du-fondateur'], ['Gouvernance', '/groupe/gouvernance'], ['Finances', '/finances'], ['Engagements', '/engagements'], ['Actualités', '/actualites']] },
];
const lien = 'inline-flex min-h-9 items-center text-[#d3def4] underline-offset-4 hover:text-white hover:underline';

export const Pied = () => (
  <footer className="mx-2 mb-2 mt-[clamp(44px,5vw,72px)] overflow-hidden rounded-panneau bg-nuit text-white sm:mx-3 sm:mb-3">
    <div className="sombre rounded-b-panneau bg-bleu"><div className="mx-auto flex max-w-300 flex-wrap items-center justify-between gap-5 px-5 py-8 lg:py-10"><div><h2 className="t-1">Un risque à placer ?</h2><p className="mt-1.5 text-[#d3def4]">Indiquez la branche, le pays et les capitaux assurés.</p></div><Bouton href="/contact" ton="principal">Soumettre un risque</Bouton></div></div>
    <div className="sombre mx-auto max-w-300 px-5 pb-6 pt-9 max-nav:pb-24">
      <div className="grid grid-cols-2 gap-x-6 gap-y-7 lg:grid-cols-[1.8fr_1fr_1fr_1fr]">
        <address className="col-span-2 not-italic leading-relaxed lg:col-span-1"><b className="text-xl font-semibold">AVENI-RE</b><p className="mt-2 max-w-[36ch] text-[#d3def4]">Immeuble AVENI-RE, Cocody II Plateaux 7ème Tranche, rue C23, îlot 263, Abidjan</p><a className={lien} href={CONTACT.telLien}>{CONTACT.tel}</a><br /><a className={lien} href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></address>
        {COLONNES.map(c => <nav key={c.titre} aria-label={c.titre}><h3 className="mb-1 font-semibold">{c.titre}</h3><ul>{c.liens.map(([n, h]) => <li key={h}><Link className={lien} href={h}>{n}</Link></li>)}</ul></nav>)}
        <nav aria-label="Réseaux"><h3 className="mb-1 font-semibold">Suivre</h3><ul>{RESEAUX.map(r => <li key={r.nom}><a className={lien} href={r.href} target="_blank" rel="noreferrer">{r.nom}</a></li>)}</ul></nav>
      </div>
      <p className="mt-8 flex flex-wrap justify-between gap-x-6 gap-y-1.5 border-t border-cobalt pt-5 text-sm text-[#d3def4]"><span>{EN_LIGNE ? `© ${new Date().getFullYear()} AVENI-RE` : 'Maquette de proposition, non officielle'}</span><Link href="/mentions-legales" className="underline underline-offset-4">Mentions légales et données personnelles</Link></p>
    </div>
  </footer>
);
