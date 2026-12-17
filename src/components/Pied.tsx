import { CONTACT, EN_LIGNE, RESEAUX } from '@/content/site';
import { dico, type Langue } from '@/i18n';
import { Lien } from '@/i18n/Contexte';
import { GererCookies } from './Cookies';
import { Bouton, Photo } from './ui';

const lien = 'inline-flex min-h-10 items-center text-brume underline-offset-4 hover:text-white hover:underline';

export function Pied({ l }: { l: Langue }) {
  const t = dico(l), m = t.commun.menu, p = t.pied;
  const colonnes = [
    { titre: p.metier, liens: [[m.souscription, '/souscription'], [m.assistance, '/assistance-technique'], [m.drones, '/drones'], [m.contact, '/contact']] },
    { titre: p.compagnie, liens: [[m.apropos, '/a-propos'], [p.fondateur, '/a-propos/mot-du-fondateur'], [p.gouvernance, '/a-propos/gouvernance'], [m.finances, '/finances'], [m.documents, '/documents'], [m.engagements, '/engagements'], [m.actualites, '/actualites']] },
  ];
  return (
    <footer className="sombre mx-2 mb-2 mt-[clamp(64px,7.4vw,116px)] overflow-clip rounded-panneau bg-bleu sm:mx-3 sm:mb-3">
      <div className="relative -mb-10 bg-nuit">
        <Photo nom="navire" nuit tailles="100vw" parallaxe className="max-lg:[&_img]:origin-left max-lg:[&_img]:scale-160 max-lg:[&_img]:object-[0%_50%] lg:[&_img]:object-[50%_60%]" />
        <div className="relative mx-auto max-w-[1360px] px-6 pb-24 pt-[clamp(44px,7vw,110px)] lg:pb-[clamp(120px,11vw,190px)]"><h2 className="t-1">{p.appel}</h2><p className="mb-7 mt-3 max-w-[30ch] text-lg leading-snug">{p.appelTexte}</p><Bouton href="/contact" ton="principal">{t.commun.nav.soumettre}</Bouton></div>
      </div>
      <div className="relative rounded-t-panneau bg-bleu"><div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-x-6 sm:grid-cols-3 gap-y-7 px-6 pb-9 pt-10 lg:gap-y-9 lg:pb-12 lg:grid-cols-[1.8fr_1fr_1fr_.8fr] lg:pt-16">
        <address className="col-span-full not-italic lg:col-span-1"><p className="max-w-[26ch] text-xl leading-snug tracking-tight">Immeuble AVENI-RE, Cocody II Plateaux 7ème Tranche, rue C23, îlot 263, Abidjan</p><p className="mt-4 grid justify-items-start text-lg"><a className="inline-flex min-h-10 items-center hover:underline" href={CONTACT.telLien}>{CONTACT.tel}</a><a className="inline-flex min-h-10 items-center hover:underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p></address>
        {colonnes.map(c => <nav key={c.titre} aria-label={c.titre}><h3 className="mb-2 text-lg font-semibold">{c.titre}</h3><ul>{c.liens.map(([n, h]) => <li key={h}><Lien className={lien} href={h}>{n}</Lien></li>)}</ul></nav>)}
        <nav aria-label={p.suivre}><h3 className="mb-2 text-lg font-semibold">{p.suivre}</h3><ul>{RESEAUX.map(r => <li key={r.nom}><a className={lien} href={r.href} target="_blank" rel="noreferrer">{r.nom}</a></li>)}</ul></nav>
      </div></div>
      <div className="rounded-t-panneau bg-nuit py-5 max-nav:pb-38">
        <div className="relative mx-auto flex max-w-[1360px] flex-wrap justify-between gap-x-6 gap-y-1 px-6 text-[15px] text-brume nav:pr-24 min-[1600px]:pr-6"><span className="flex min-h-10 items-center">{EN_LIGNE ? `© ${new Date().getFullYear()} AVENI-RE, ${p.societe}` : p.maquette}</span><span className="flex flex-wrap gap-x-6"><Lien href="/mentions-legales" className={lien}>{p.mentions}</Lien><Lien href="/cookies" className={lien}>{t.commun.cookies.page}</Lien><GererCookies className={lien} /></span></div>
      </div>
    </footer>
  );
}
