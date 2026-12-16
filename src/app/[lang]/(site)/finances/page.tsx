import type { Metadata } from 'next';
import { Anneau } from '@/components/Anneau';
import { Barres } from '@/components/Barres';
import { Donnees } from '@/components/Donnees';
import { Bento, Bouton, Icone, TetePage, TeteSection, Tuile } from '@/components/ui';
import { CAPITAL, DOCUMENTS, NOTATION } from '@/content/site';
import { dico, langueDe, meta, type Parametres } from '@/i18n';
import { Lien } from '@/i18n/Contexte';
import { ariane } from '@/lib/seo';

export async function generateMetadata({ params }: Parametres): Promise<Metadata> { const l = await langueDe(params), t = dico(l).finances; return meta(l, '/finances', t.seo, t.description); }

export default async function Finances({ params }: Parametres) {
  const l = await langueDe(params), d = dico(l), t = d.finances;
  return (<>
    <Donnees d={ariane(l, [d.commun.menu.finances, '/finances'])} />
    <TetePage photo="boulevard" cadrage="50% 45%" titre={t.titre} intro={t.intro} action={<Bouton href="#documents">{t.voir}</Bouton>} />
    <section className="cadre section"><Bento>
      <Tuile fond="bleu" titre={t.compare} className="sm:col-span-6 lg:col-span-7"><Barres noms={t.comptes} unite={t.unite} /></Tuile>
      <Tuile fond="clair" titre={t.notation} texte={t.notationTexte} className="sm:col-span-6 lg:col-span-5"><dl className="mt-auto grid grid-cols-2 gap-3 pt-8">{[[NOTATION.long, t.long], [NOTATION.court, t.court]].map(([n, x]) => <div key={x} className="flex flex-col-reverse justify-end rounded-[20px] bg-white p-5"><dt className="mt-8 text-gris">{x}</dt><dd className="t-num text-bleu">{n}</dd></div>)}</dl></Tuile>
      <Tuile titre={t.actionnariat} texte={t.actionnariatTexte} className="sm:col-span-6 lg:col-span-12"><div className="mt-7 grid items-center gap-8 sm:grid-cols-[200px_1fr] lg:gap-16"><Anneau l={l} className="w-50 max-sm:mx-auto" /><ul className="grid gap-x-12 sm:grid-cols-2">{CAPITAL.map(c => <li key={c.cle} className="flex items-center gap-3 border-b border-trait py-4 text-lg"><i className="size-3.5 rounded-full" style={{ background: c.couleur }} /><span>{t.capital[c.cle]}</span><b className="ml-auto text-2xl font-semibold text-bleu">{c.part}{l === 'fr' ? ' ' : ''}%</b></li>)}</ul></div></Tuile>
    </Bento></section>
    <section className="cadre section" id="documents"><TeteSection titre={t.documents}>{t.documentsTexte}</TeteSection>
      <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-3">{DOCUMENTS.map(s => <li key={s} className="first:sm:col-span-2 lg:first:col-span-3"><Lien href={`/finances/documents/${s}`} className="group flex h-full min-h-24 items-center justify-between gap-4 rounded-tuile bg-fond p-5 transition-colors hover:bg-clair lg:p-6"><span className="leading-snug"><b className="t-2 block text-bleu">{t.liste[s][0]}</b><span className="mt-1 block text-gris">{t.liste[s][1]}</span></span><span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-bleu transition-colors group-hover:bg-bleu group-hover:text-white"><Icone nom="fleche" className="transition-transform duration-300 group-hover:rotate-45" /></span></Lien></li>)}</ul></section>
  </>);
}
