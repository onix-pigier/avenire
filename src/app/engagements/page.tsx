import type { Metadata } from 'next';
import { Bento, Bouton, TetePage, TeteSection, Tuile } from '@/components/ui';

export const metadata: Metadata = { title: 'Engagements', description: 'Environnement, social et gouvernance : la politique RSE d’AVENI-RE.' };
const Ecole = () => <svg viewBox="0 0 420 250" aria-hidden className="mt-6 w-full sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:w-[46%]"><circle cx="330" cy="90" r="62" fill="#eb6d32" /><path d="M0 250h420v-26H0z" fill="#0c2f70" /><path d="M60 110h300v114H60z" fill="#fff" /><path d="M270 110h90v114h-90z" fill="#dbe7fd" /><path d="M40 112 210 44l170 68z" fill="#0c2f70" /><path d="M188 154h44v70h-44z" fill="#eb6d32" /><path d="M84 140h34v34H84zM136 140h34v34h-34zM250 140h34v34h-34zM302 140h34v34h-34z" fill="#2460dc" /><path d="M28 224v-60" stroke="#7c2f0c" strokeWidth="8" /><circle cx="28" cy="146" r="30" fill="#143f9c" /><path d="M210 44V8" stroke="#0a0f1c" strokeWidth="4" /><path d="M212 8h34v20h-34z" fill="#eb6d32" /></svg>;
const ACTIONS = [['Santé', 'Dons à l’orphelinat de Bingerville et à l’hôpital de Deido, à Douala.'], ['Éducation', 'Salles de classe aménagées à Apangakro et au lycée de Walaldé.'], ['Cadre de vie', 'Ramassage de déchets à Grand-Bassam et aide à la construction d’une mosquée à Dakar.']];

export default function Engagements() {
  return (<>
    <TetePage fond="orange" titre="Assurer aussi ce qui vient" intro="Climat, égalité, éthique : des engagements avec un chiffre et une échéance.">
      <svg viewBox="0 0 500 500" aria-hidden className="absolute bottom-0 right-0 hidden h-[88%] lg:block"><circle cx="300" cy="200" r="150" fill="#ffd8c4" /><path d="M0 500C60 380 180 330 260 360s180 20 240-40v180z" fill="#0c2f70" /><path d="M250 380V150" stroke="#0a0f1c" strokeWidth="14" strokeLinecap="round" /><path d="M250 250C150 250 110 190 110 120c90 0 140 50 140 130z" fill="#2460dc" /><path d="M250 210c0-90 50-140 150-140 0 90-50 140-150 140z" fill="#0c2f70" /><path d="M250 330c0-60 40-100 120-100 0 70-50 100-120 100z" fill="#2460dc" /></svg>
    </TetePage>
    <section className="cadre section"><TeteSection titre="Environnement" /><Bento>
      <Tuile fond="peche" titre="500 000 petits planteurs à protéger" texte="Un programme à l’étude face aux risques climatiques." className="min-h-85 sm:col-span-6 lg:col-span-6"><div aria-hidden className="mt-auto grid grid-cols-[repeat(auto-fill,minmax(24px,1fr))] gap-1.5 pt-8">{Array.from({ length: 48 }, (_, i) => <i key={i} className={`h-6 rounded-full ${i % 3 ? 'rounded-tr-none bg-orange' : 'rounded-tl-none bg-bleu'}`} />)}</div></Tuile>
      <Tuile fond="noir" titre="Portefeuille sous critères ESG" texte="L’objectif pour 2027." className="lg:col-span-3"><p className="t-num mt-auto pt-8">30 %</p></Tuile>
      <Tuile titre="Empreinte mesurée" texte="Premier bilan carbone en 2024. Solaire photovoltaïque, flotte renouvelée et moins de déplacements." className="lg:col-span-3" />
    </Bento></section>
    <section className="cadre section"><TeteSection titre="Social" /><Bento>
      <Tuile titre="Femmes dans l’effectif" texte="Objectif : 50 % d’ici 2028." className="lg:col-span-4"><p className="t-num mt-auto pt-8">30 %</p></Tuile>
      <Tuile fond="peche" href="/actualites/ecole-oestrem-renovee" titre="Une école rénovée à Cocody" texte="L’école primaire publique K. Oestrem, à la Riviera 3, remise en état avec la Fondation BJKD." className="min-h-85 lg:col-span-8"><Ecole /></Tuile>
      <Tuile fond="noir" titre="Formations dispensées en 2024" className="min-h-60 sm:col-span-6 lg:col-span-12"><p className="t-num mt-auto pt-8">28</p></Tuile>
      {ACTIONS.map(([t, d], i) => <Tuile key={t} fond={(['vif', 'clair', 'orange'] as const)[i]} titre={t} texte={d} className="min-h-60 lg:col-span-4" />)}
    </Bento></section>
    <section className="cadre section"><TeteSection titre="Éthique" /><Bento>
      <Tuile fond="bleu" titre="Formés à l’anti-corruption" className="lg:col-span-4"><p className="t-num mt-auto pt-8">95 %</p></Tuile>
      <Tuile titre="Code de conduite adopté" texte="Par l’ensemble des employés." className="lg:col-span-4"><p className="t-num mt-auto pt-8">100 %</p></Tuile>
      <Tuile fond="noir" titre="Un gestionnaire des risques dédié" texte="Les risques climatiques et sociaux entrent dans l’évaluation interne des risques et de la solvabilité (ORSA)." className="lg:col-span-4"><div className="mt-auto pt-8"><Bouton href="/groupe/gouvernance" ton="orange">La gouvernance</Bouton></div></Tuile>
    </Bento><div className="mt-8 px-2 lg:px-7"><Bouton href="/finances/documents/rapport-esg-2024">Lire le rapport ESG 2024</Bouton></div></section>
  </>);
}
