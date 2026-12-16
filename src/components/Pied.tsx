import Link from 'next/link';
import { CONTACT, EN_LIGNE, RESEAUX } from '@/content/site';
import { Bouton } from './ui';

const COLONNES = [
  { titre: 'Métier', liens: [['Capacités', '/souscription'], ['Assistance technique', '/assistance-technique'], ['Assurer un drone', '/drones'], ['Contact', '/contact']] },
  { titre: 'Compagnie', liens: [['Groupe', '/groupe'], ['Mot du fondateur', '/groupe/mot-du-fondateur'], ['Gouvernance', '/groupe/gouvernance'], ['Finances', '/finances'], ['Engagements', '/engagements'], ['Actualités', '/actualites']] },
];
const lien = 'inline-flex min-h-10 items-center text-[#cfdcf6] underline-offset-4 hover:text-white hover:underline';

export const Pied = () => (
  <footer className="m-2 mt-[clamp(64px,9vw,128px)] overflow-hidden rounded-panneau bg-vif text-white sm:m-3 sm:mt-[clamp(64px,9vw,128px)]">
    <div className="grid justify-items-center gap-8 px-5 py-[clamp(56px,8vw,110px)] text-center"><h2 className="t-1 max-w-[13em]">Votre prochain risque mérite un voisin solide</h2><Bouton href="/contact" ton="orange">Soumettre un risque</Bouton></div>
    <div className="grid grid-cols-2 gap-8 rounded-t-panneau bg-bleu p-[clamp(28px,4vw,56px)] lg:grid-cols-[2fr_1fr_1fr_1fr]">
      <address className="col-span-2 max-w-[26ch] text-xl not-italic leading-snug tracking-tight lg:col-span-1">Immeuble AVENI-RE, II Plateaux 7ème Tranche, rue C23, Cocody, Abidjan<br /><a className="mt-4 inline-block hover:underline" href={CONTACT.telLien}>{CONTACT.tel}</a></address>
      {COLONNES.map(c => <nav key={c.titre} aria-label={c.titre}><h3 className="mb-2 text-lg font-[560]">{c.titre}</h3><ul>{c.liens.map(([n, h]) => <li key={h}><Link className={lien} href={h}>{n}</Link></li>)}</ul></nav>)}
      <nav aria-label="Réseaux"><h3 className="mb-2 text-lg font-[560]">Suivre</h3><ul>{RESEAUX.map(r => <li key={r.nom}><a className={lien} href={r.href} target="_blank" rel="noreferrer">{r.nom}</a></li>)}</ul></nav>
    </div>
    <div className="bg-bleu"><div className="overflow-hidden rounded-t-panneau bg-noir px-[clamp(20px,4vw,56px)] pt-7.5 max-nav:pb-23">
      <p className="flex flex-wrap justify-between gap-x-6 gap-y-1.5 text-sm text-[#c3c9d6]">{EN_LIGNE ? <span>© {new Date().getFullYear()} AVENI-RE</span> : <span>Maquette de proposition, non officielle</span>}<Link href="/mentions-legales" className="underline underline-offset-4">Mentions légales et données personnelles</Link></p>
      <div aria-hidden className="-ml-[.05em] -mb-[.07em] mt-8 whitespace-nowrap text-[21.4vw] font-[640] leading-[.78] tracking-[-.035em]">AVENI-RE</div>
    </div></div>
  </footer>
);
