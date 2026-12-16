import type { Metadata } from 'next';
import { Donnees } from '@/components/Donnees';
import { Bento, Bouton, TetePage, TeteSection, Tuile } from '@/components/ui';
import { CONSEIL } from '@/content/site';
import { dico, langueDe, meta, type Parametres } from '@/i18n';
import { ariane } from '@/lib/seo';

export async function generateMetadata({ params }: Parametres): Promise<Metadata> { const l = await langueDe(params), t = dico(l).gouvernance; return meta(l, '/a-propos/gouvernance', t.seo, t.description, '/photos/conseil.jpg'); }
const ICONES = ['globe', 'balance', 'bouclier'] as const;
const personne = 'flex min-h-14 items-center justify-between gap-3 text-lg';

export default async function Gouvernance({ params }: Parametres) {
  const l = await langueDe(params), d = dico(l), t = d.gouvernance;
  return (<>
    <Donnees d={ariane(l, [d.commun.menu.apropos, '/a-propos'], [t.titre, '/a-propos/gouvernance'])} />
    <TetePage photo="conseil" cadrage="50% 60%" titre={t.titre} intro={t.intro} parent={{ nom: d.apropos.titre, href: '/a-propos' }} action={<Bouton href="/contact?objet=documents" ton="principal">{t.statuts}</Bouton>} />
    <section className="cadre section"><Bento>{t.organes.map(([a, x], i) => <Tuile key={a} icone={ICONES[i]} titre={a} texte={x} className="last:sm:col-span-6 lg:col-span-4 lg:last:col-span-4" />)}</Bento></section>
    <section className="cadre section"><TeteSection titre={t.conseil}>{t.conseilTexte}</TeteSection>
      <div className="grid gap-3 lg:grid-cols-2">{CONSEIL.comites.map(c => <article key={c.cle} className="rounded-panneau border border-trait p-6 lg:p-10"><h3 className="t-2 text-bleu">{t.comites[c.cle]}</h3><ul className="mt-5 divide-y divide-trait"><li className={personne}><b className="font-semibold">{c.president}</b><span className="text-base text-gris">{t.president}</span></li>{c.membres.map(m => <li key={m} className={personne}>{m}<span className="text-base text-gris">{t.membre}</span></li>)}</ul></article>)}</div></section>
  </>);
}
