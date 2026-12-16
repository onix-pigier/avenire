'use client';
import type { ReactNode } from 'react';
import { CONTACT } from '@/content/site';
import { Lien, useLangue } from '@/i18n/Contexte';
import { Bouton, Icone, Photo } from './ui';

/** Pages d'erreur et d'indisponibilité : une bouée en pleine mer, ce qui s'est passé, et par où repartir. */
export function Etat({ quoi, code, action, liens = false }: { quoi: 'introuvable' | 'supprimee' | 'erreur' | 'maintenance'; code: number; action?: ReactNode; liens?: boolean }) {
  const { t } = useLangue(), e = t.etats;
  return (
    <section className="px-2 pt-2 sm:px-3"><div className="sombre relative flex min-h-[calc(100svh-40px)] flex-col justify-end overflow-hidden rounded-panneau bg-nuit">
      <Photo nom="bouee" nuit priorite className="[&_img]:object-[30%_50%] lg:[&_img]:object-[76%_50%]" />
      <div className="relative mx-auto w-full max-w-[1360px] px-5 pb-28 pt-40 lg:px-6 lg:pb-16">
        <p className="text-xl font-medium">{e.code} {code}</p><h1 className="t-hero mt-3 max-w-[11em] text-[clamp(40px,5.6vw,92px)]">{e[quoi].titre}</h1><p className="mt-5 max-w-[46ch] text-xl leading-snug">{e[quoi].texte}</p>
        <div className="mt-8 flex flex-wrap gap-3">{action ?? <Bouton href="/" ton="principal">{e.retour}</Bouton>}<a href={CONTACT.telLien} className="inline-flex h-13 items-center gap-3 rounded-full bg-white px-6 font-semibold text-bleu transition-colors hover:bg-orange hover:text-nuit"><Icone nom="tel" />{CONTACT.tel}</a></div>
        {liens && <ul className="mt-10 flex flex-wrap gap-2">{([['souscription', '/souscription'], ['assistance', '/assistance-technique'], ['apropos', '/a-propos'], ['finances', '/finances'], ['contact', '/contact']] as const).map(([c, h]) => <li key={h}><Lien href={h} className="inline-flex h-12 items-center rounded-full bg-bleu px-5 font-medium transition-colors hover:bg-white hover:text-bleu">{t.menu[c]}</Lien></li>)}</ul>}
      </div></div></section>
  );
}
