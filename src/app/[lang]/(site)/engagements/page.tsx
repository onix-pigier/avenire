import type { Metadata } from 'next';
import { Donnees } from '@/components/Donnees';
import { Bento, Bouton, Photo, TetePage, TeteSection, Tuile } from '@/components/ui';
import { dico, langueDe, meta, type Parametres } from '@/i18n';
import { ariane } from '@/lib/seo';

export async function generateMetadata({ params }: Parametres): Promise<Metadata> { const l = await langueDe(params), t = dico(l).engagements; return meta(l, '/engagements', t.seo, t.description, '/photos/cacao.jpg'); }
const Chiffre = ({ c: [n, a, x], bleu, className = '' }: { c: string[]; bleu?: boolean; className?: string }) => <Tuile fond={bleu ? 'bleu' : 'gris'} className={`min-h-60 justify-between ${className}`}><p className={`t-num ${bleu ? '' : 'text-bleu'}`}>{n}</p><div className="pt-8"><h3 className={`t-2 ${bleu ? '' : 'text-bleu'}`}>{a}</h3>{x && <p className={`mt-1.5 ${bleu ? 'text-brume' : 'text-gris'}`}>{x}</p>}</div></Tuile>;

export default async function Engagements({ params }: Parametres) {
  const l = await langueDe(params), d = dico(l), t = d.engagements;
  return (<>
    <Donnees d={ariane(l, [d.commun.menu.engagements, '/engagements'])} />
    <TetePage photo="cacao" cadrage="72% 45%" titre={t.titre} intro={t.intro} action={<Bouton href="/finances/documents/rapport-esg-2024" ton="principal">{t.rapport}</Bouton>} />
    <section className="cadre section"><TeteSection titre={t.environnement} /><Bento><Chiffre bleu c={t.planteurs} className="lg:col-span-5" /><Chiffre c={t.portefeuille} className="lg:col-span-3" /><Tuile fond="clair" icone="globe" titre={t.empreinte[0]} texte={t.empreinte[1]} className="sm:col-span-6 lg:col-span-4" /></Bento></section>
    <section className="cadre section"><TeteSection titre={t.social} /><Bento>
      <Tuile href="/actualites/ecole-oestrem-renovee" titre={t.ecole[0]} texte={t.ecole[1]} suite={t.ecole[2]} className="min-h-80 sm:col-span-6 max-lg:pb-58 lg:col-span-6 lg:pr-[50%]"><div className="absolute inset-x-3 bottom-3 h-48 overflow-hidden rounded-[20px] lg:inset-y-3 lg:left-auto lg:h-auto lg:w-[45%]"><Photo nom="formation" tailles="(min-width:1024px) 25vw, 100vw" cadrage="30% 50%" /></div></Tuile>
      <Chiffre c={t.femmes} className="lg:col-span-3" /><Chiffre c={t.formations} className="lg:col-span-3" />
      {t.actions.map(([a, x]) => <Tuile key={a} fond="blanc" titre={a} texte={x} className="last:sm:col-span-6 lg:col-span-4 lg:last:col-span-4" />)}
    </Bento></section>
    <section className="cadre section"><TeteSection titre={t.ethique} /><Bento><Chiffre c={t.conduite} className="lg:col-span-3" /><Chiffre c={t.corruption} className="lg:col-span-3" /><Tuile fond="clair" icone="balance" href="/a-propos/gouvernance" titre={t.risques[0]} texte={t.risques[1]} suite={t.risques[2]} className="sm:col-span-6 lg:col-span-6" /></Bento></section>
  </>);
}
