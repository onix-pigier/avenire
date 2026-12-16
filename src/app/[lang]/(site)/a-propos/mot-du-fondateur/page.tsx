import type { Metadata } from 'next';
import { Donnees } from '@/components/Donnees';
import { Bouton, TetePage } from '@/components/ui';
import { dico, langueDe, meta, type Parametres } from '@/i18n';
import { ariane } from '@/lib/seo';

/* La lettre est signée : elle est résumée à la troisième personne, pas réécrite à sa place.
   Pour publier le texte intégral, remplacer `fondateur.idees` dans src/i18n avec l'accord d'AVENI-RE. */
export async function generateMetadata({ params }: Parametres): Promise<Metadata> { const l = await langueDe(params), t = dico(l).fondateur; return meta(l, '/a-propos/mot-du-fondateur', t.seo, t.description); }

export default async function Mot({ params }: Parametres) {
  const l = await langueDe(params), d = dico(l), t = d.fondateur;
  return (<>
    <Donnees d={ariane(l, [d.commun.menu.apropos, '/a-propos'], [t.titre, '/a-propos/mot-du-fondateur'])} />
    <TetePage photo="boulevard" cadrage="60% 60%" titre={t.titre} intro={t.intro} parent={{ nom: d.apropos.titre, href: '/a-propos' }} />
    <section className="cadre section"><div className="grid gap-3 lg:grid-cols-[1.1fr_1fr]">
      <figure className="sombre flex flex-col justify-between gap-12 rounded-panneau bg-bleu p-7 lg:p-14"><blockquote className="t-page">{t.citation}</blockquote><figcaption className="text-lg text-brume">{t.legende}</figcaption></figure>
      <div className="grid gap-3">{t.idees.map(([a, x]) => <article key={a} className="rounded-tuile bg-fond p-6 lg:p-8"><h2 className="t-2 text-bleu">{a}</h2><p className="mt-2 text-gris">{x}</p></article>)}<Bouton href="/a-propos/gouvernance" className="mt-3 text-bleu">{t.suite}</Bouton></div>
    </div></section>
  </>);
}
