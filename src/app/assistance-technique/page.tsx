import type { Metadata } from 'next';
import { Formations } from '@/components/Formations';
import { Bento, Bouton, TetePage, TeteSection, Tuile } from '@/components/ui';

export const metadata: Metadata = { title: 'Assistance technique', description: 'Visites de risques, cotations et formations pour les cédantes.' };
const ETAPES = [['casque', 'Auditer', 'La conformité et la qualité des systèmes de sécurité, sur site.'], ['alerte', 'Évaluer', 'La vulnérabilité des installations, pour mieux apprécier le risque.'], ['bouclier', 'Optimiser', 'Les mesures correctives qui réduisent la probabilité de sinistre.']] as const;

export default function Assistance() {
  return (<>
    <TetePage icone="casque" titre="Assistance technique aux cédantes" intro="Ingénieurs, professionnels de la réassurance et financiers vous accompagnent : visites de risques, cotations, encadrement et formation." action={<><Bouton href="/contact?objet=visite" ton="principal">Demander une visite</Bouton><Bouton href="#formations">Voir les formations</Bouton></>} />
    <section className="cadre section"><TeteSection titre="La visite de risque">Sur simple demande de la cédante, pour les risques industriels.</TeteSection>
      <Bento>{ETAPES.map(([i, t, d]) => <Tuile key={t} icone={i} titre={t} texte={d} className="lg:col-span-4" />)}</Bento></section>
    <section className="cadre section" id="cotation"><TeteSection titre="Cotation, encadrement et formation" /><Bento>
      <Tuile fond="blanc" href="/contact?objet=facultative" titre="Cotation des risques complexes" texte="Analyse, structuration et tarif pour les risques industriels, commerciaux et les grands projets d’infrastructure, dans le respect du cadre réglementaire." suite="Demander une cotation" className="lg:col-span-6" />
      <Tuile fond="blanc" titre="Encadrement technique" texte="Aide à la mise en place de programmes de réassurance et de produits nouveaux, et à la confection des comptes de réassurance." className="lg:col-span-6" />
      <Tuile fond="blanc" titre="Séminaires" texte="Locaux ou internationaux, ils réunissent les cadres de plusieurs marchés : assurance maritime, risques techniques, incendie, responsabilité civile, comptabilité de la réassurance." className="lg:col-span-6" />
      <Tuile fond="blanc" href="/contact?objet=formation" titre="Formations à la carte" texte="Conçues à la demande de la cédante, dans ses locaux ou dans les nôtres." suite="Demander une formation" className="lg:col-span-6" />
    </Bento></section>
    <div id="formations" className="cadre section"><Formations /></div>
  </>);
}
