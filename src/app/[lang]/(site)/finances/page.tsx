import type { Metadata } from 'next';
import { Anneau } from '@/components/Anneau';
import { Barres } from '@/components/Barres';
import { CarteDocument } from '@/components/Documents';
import { Donnees } from '@/components/Donnees';
import { Bento, Bouton, LienTexte, TetePage, TeteSection, Tuile } from '@/components/ui';
import { ANNEES, BILAN_2024, CAPITAL, DOCUMENTS, NOTATION, PRIMES, RATIOS } from '@/content/site';
import { dico, langueDe, meta, nombre, type Parametres } from '@/i18n';
import { ariane } from '@/lib/seo';

export async function generateMetadata({ params }: Parametres): Promise<Metadata> { const l = await langueDe(params), t = dico(l).finances; return meta(l, '/finances', t.seo, t.description); }

export default async function Finances({ params }: Parametres) {
  const l = await langueDe(params), d = dico(l), t = d.finances, pc = l === 'fr' ? '\u00a0%' : '%';
  const ratio = (x: number) => x.toLocaleString(l === 'fr' ? 'fr-FR' : 'en-GB', { minimumFractionDigits: 2 }), annees = [Number(ANNEES[0]) - 1, ...ANNEES];
  return (<>
    <Donnees d={ariane(l, [d.commun.menu.finances, '/finances'])} />
    <TetePage photo="boulevard" cadrage="50% 45%" titre={t.titre} intro={t.intro} action={<Bouton href="#documents">{t.voir}</Bouton>} />
    <section className="cadre section"><Bento>
      <Tuile fond="bleu" titre={t.compare} className="sm:col-span-6 lg:col-span-7"><Barres l={l} noms={t.comptes} unite={t.unite} /><p className="mt-6 border-t border-cobalt pt-5 leading-snug text-brume">{t.bilan.replace('{bilan}', nombre(l, BILAN_2024.bilan)).replace('{exploitation}', nombre(l, BILAN_2024.exploitation))}</p></Tuile>
      <Tuile fond="clair" titre={t.notation} texte={t.notationTexte} className="sm:col-span-6 lg:col-span-5"><dl className="mt-auto grid grid-cols-2 gap-3 pt-8">{[[NOTATION.long, t.long], [NOTATION.court, t.court]].map(([n, x]) => <div key={x} className="flex flex-col-reverse justify-end rounded-[20px] bg-white p-5"><dt className="mt-8 text-gris">{x}</dt><dd className="t-num text-bleu">{n}</dd></div>)}</dl></Tuile>
      <Tuile titre={t.primes} texte={t.primesTexte} className="sm:col-span-6 lg:col-span-7"><ul className="mt-7 grid flex-1 content-between gap-4">{PRIMES.map(x => <li key={x.cle}><p className="mb-1.5 flex justify-between gap-3"><span>{t.parts[x.cle]}</span><b className="font-semibold tabular-nums text-bleu">{x.part}{pc}</b></p><div aria-hidden className="h-2.5 rounded-full bg-clair"><i className="pousse block h-full rounded-full bg-bleu" style={{ width: `${x.part / PRIMES[0].part * 100}%` }} /></div></li>)}</ul></Tuile>
      <Tuile titre={t.ratios} texte={t.ratiosTexte} className="sm:col-span-6 lg:col-span-5"><table className="mt-7 w-full flex-1 text-left tabular-nums"><thead><tr className="text-gris"><td />{annees.map(a => <th key={a} scope="col" className="pb-3 pl-2 text-right font-medium">{a}</th>)}</tr></thead><tbody>{RATIOS.map(r => <tr key={r.cle} className="border-t border-trait"><th scope="row" className="py-4 pr-2 font-normal leading-snug">{t.ratio[r.cle]}</th>{r.valeurs.map((v, i) => <td key={i} className={`whitespace-nowrap py-4 pl-2 text-right ${i === 2 ? 'text-lg font-semibold text-bleu' : 'text-gris'}`}>{ratio(v)}</td>)}</tr>)}</tbody></table></Tuile>
      <Tuile titre={t.actionnariat} texte={t.actionnariatTexte} className="sm:col-span-6 lg:col-span-12"><div className="mt-7 grid items-center gap-8 sm:grid-cols-[200px_1fr] lg:gap-16"><Anneau l={l} className="w-50 max-sm:mx-auto" /><ul className="grid gap-x-12 sm:grid-cols-2">{CAPITAL.map(c => <li key={c.cle} className="flex items-center gap-3 border-b border-trait py-4 text-lg"><i className="size-3.5 rounded-full" style={{ background: c.couleur }} /><span>{t.capital[c.cle]}</span><b className="ml-auto text-2xl font-semibold text-bleu">{c.part}{l === 'fr' ? ' ' : ''}%</b></li>)}</ul></div></Tuile>
    </Bento></section>
    <section className="cadre section" id="documents"><TeteSection titre={t.documents} action={<LienTexte href="/documents" className="text-bleu">{t.tous}</LienTexte>}>{t.documentsTexte}</TeteSection>
      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{DOCUMENTS.filter(x => x.genre === 'notation' || x.genre === 'comptes').map(x => <CarteDocument key={x.slug} document={x} l={l} />)}</ul></section>
  </>);
}
