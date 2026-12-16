import type { Metadata } from 'next';
import { Bento, Bouton, TetePage, TeteSection, Tuile } from '@/components/ui';

export const metadata: Metadata = { title: 'Engagements', description: 'Environnement, social et gouvernance : la politique RSE d’AVENI-RE.' };
const ACTIONS = [['Santé', 'Dons à l’orphelinat de Bingerville et à l’hôpital de Deido, à Douala.'], ['Éducation', 'Salles de classe aménagées à Apangakro et au lycée de Walaldé.'], ['Cadre de vie', 'Ramassage de déchets à Grand-Bassam et aide à la construction d’une mosquée à Dakar.']];

const Chiffre = ({ n, t, d }: { n: string; t: string; d?: string }) => <Tuile className="lg:col-span-4"><p className="t-num text-bleu">{n}</p><h3 className="t-2 mt-3 text-bleu">{t}</h3>{d && <p className="mt-1 text-gris">{d}</p>}</Tuile>;

export default function Engagements() {
  return (<>
    <TetePage icone="ecole" titre="Politique RSE" intro="Environnement, social et gouvernance : des engagements suivis par des chiffres et des échéances." action={<Bouton href="/finances/documents/rapport-esg-2024" ton="principal">Lire le rapport ESG 2024</Bouton>} />
    <section className="cadre section"><TeteSection titre="Environnement" /><Bento>
      <Chiffre n="500 000" t="Petits planteurs à protéger" d="Un programme à l’étude face aux risques climatiques." />
      <Chiffre n="30 %" t="Du portefeuille sous critères ESG" d="L’objectif pour 2027." />
      <Tuile titre="Empreinte mesurée" texte="Premier bilan carbone en 2024. Solaire photovoltaïque, flotte automobile renouvelée et moins de déplacements professionnels." className="sm:col-span-6 lg:col-span-4" />
    </Bento></section>
    <section className="cadre section"><TeteSection titre="Social" /><Bento>
      <Chiffre n="30 %" t="De femmes dans l’effectif" d="Objectif : 50 % d’ici 2028." />
      <Chiffre n="28" t="Formations dispensées en 2024" />
      <Tuile fond="blanc" href="/actualites/ecole-oestrem-renovee" titre="Une école rénovée à Cocody" texte="L’école primaire publique K. Oestrem, remise en état avec la Fondation BJKD." suite="Lire l’article" className="sm:col-span-6 lg:col-span-4" />
      {ACTIONS.map(([t, d]) => <Tuile key={t} fond="blanc" titre={t} texte={d} className="lg:col-span-4" />)}
    </Bento></section>
    <section className="cadre section"><TeteSection titre="Gouvernance et éthique" /><Bento>
      <Chiffre n="100 %" t="Code de conduite adopté" d="Par l’ensemble des employés." />
      <Chiffre n="95 %" t="Formés à l’anti-corruption" />
      <Tuile fond="blanc" href="/groupe/gouvernance" titre="Un gestionnaire des risques dédié" texte="Les risques climatiques et sociaux entrent dans l’évaluation interne des risques et de la solvabilité (ORSA)." suite="Voir la gouvernance" className="sm:col-span-6 lg:col-span-4" />
    </Bento></section>
  </>);
}
