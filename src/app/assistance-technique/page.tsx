import type { Metadata } from 'next';
import { Formations } from '@/components/Formations';
import { Bento, Bouton, CarteVolante, Icone, TetePage, TeteSection, Tuile } from '@/components/ui';

export const metadata: Metadata = { title: 'Assistance technique', description: 'Visites de risques, cotations et formations pour les cédantes.' };
const ETAPES = [['Auditer', 'La conformité et la qualité des systèmes de sécurité, sur site.'], ['Évaluer', 'La vulnérabilité des installations, pour mieux apprécier le risque.'], ['Optimiser', 'Les mesures correctives qui réduisent la probabilité de sinistre.']];

export default function Assistance() {
  return (<>
    <TetePage fond="noir" titre="Un ingénieur à côté du souscripteur" intro="Nous accompagnons les cédantes au-delà de la couverture : sur le site, sur le tarif, dans la formation des équipes." action={<Bouton href="/contact?objet=visite" ton="orange">Demander une visite</Bouton>}>
      <svg viewBox="0 0 600 600" aria-hidden className="absolute -right-10 bottom-0 hidden h-[96%] lg:block"><circle cx="330" cy="360" r="210" fill="#eb6d32" /><path d="M60 600V380h130V270h150v110h180v220z" fill="#2460dc" /><path d="M260 270h80v330h-80z" fill="#1a4fc0" /><path d="M95 420h55v45H95zM95 500h55v45H95zM380 420h45v45h-45zM450 420h45v45h-45zM380 500h45v45h-45zM450 500h45v45h-45z" fill="#ffd8c4" /><path d="M430 380V130h26v250z" fill="#fff" /><path d="M200 130h330v22H200z" fill="#fff" /><path d="m443 70 80 60H363z" fill="none" stroke="#fff" strokeWidth="10" /><path d="M240 152v70" stroke="#fff" strokeWidth="6" /><path d="M214 222h52v36h-52z" fill="#eb6d32" /></svg>
    </TetePage>
    <section className="cadre section"><TeteSection titre="La visite de risque">Sur simple demande de la cédante, pour les risques industriels.</TeteSection>
      <Bento>{ETAPES.map(([t, d], i) => <Tuile key={t} fond={(['clair', 'peche', 'orange'] as const)[i]} titre={t} texte={d} className="min-h-75 lg:col-span-4"><Icone nom={(['casque', 'alerte', 'bouclier'] as const)[i]} className="mt-auto size-16 stroke-[1.2]" /></Tuile>)}</Bento></section>
    <section className="cadre section" id="cotation"><Bento>
      <Tuile fond="bleu" titre="Cotation des risques complexes" texte="Analyse, structuration et tarif pour les risques industriels, commerciaux et les grands projets d’infrastructure, dans le respect du cadre réglementaire." className="min-h-105 lg:col-span-7"><CarteVolante className="bottom-9 right-8 flex -rotate-4 items-center gap-3 rounded-full! bg-white py-3! pl-3! text-noir"><span className="grid size-13 place-items-center rounded-full bg-orange"><Icone nom="calcul" /></span>Avis technique</CarteVolante></Tuile>
      <Tuile titre="Encadrement" texte="Mise en place de programmes de réassurance et de produits nouveaux, confection des comptes de réassurance." className="lg:col-span-5"><div className="mt-auto pt-8"><Bouton href="/contact?objet=facultative">Demander une cotation</Bouton></div></Tuile>
      <Tuile fond="peche" titre="Formations à la carte" texte="Conçues à la demande de la cédante, dans ses locaux ou dans les nôtres." className="lg:col-span-5"><div className="mt-auto pt-8"><Bouton href="/contact?objet=formation">Demander une formation</Bouton></div></Tuile>
      <Tuile fond="noir" titre="Séminaires" texte="Locaux ou internationaux, ils réunissent les cadres de plusieurs marchés : assurance maritime, risques techniques, incendie, responsabilité civile, comptabilité de la réassurance." className="lg:col-span-7" />
    </Bento></section>
    <div id="formations" className="pt-[clamp(32px,5vw,64px)]"><Formations /></div>
  </>);
}
