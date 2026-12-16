import type { Metadata } from 'next';
import { Capacites } from '@/components/Capacites';
import { Bento, Bouton, TetePage, TeteSection, Tuile } from '@/components/ui';
import { BRANCHES, enFr, unite } from '@/content/site';

export const metadata: Metadata = { title: 'Souscription', description: 'Facultatives et traités : les capacités d’AVENI-RE par branche.' };

export default function Souscription() {
  return (<>
    <TetePage icone="bouclier" titre="Souscription en facultative et en traité" intro="AVENI-RE apporte aux compagnies d’assurance la capacité qui leur manque, risque par risque ou sur l’ensemble d’un programme." action={<><Bouton href="/contact" ton="principal">Soumettre un risque</Bouton><Bouton href="#capacites">Voir les capacités</Bouton></>} />
    <section className="cadre section"><Bento>
      <Tuile fond="blanc" href="/contact?objet=facultative" titre="Facultatives" texte="Des capacités au-delà de vos capacités automatiques. Nous acceptons dans toutes les branches, selon les capacités disponibles dans nos zones de couverture." suite="Placer une facultative" className="lg:col-span-6" />
      <Tuile fond="blanc" href="/contact?objet=traite" titre="Traités" texte="Présents depuis 2005 sur les programmes de plusieurs compagnies, parfois comme apériteur en zone CIMA. Branches : automobile et responsabilité civile, marine, non marine." suite="Parler d’un traité" className="lg:col-span-6" />
    </Bento></section>
    <section className="cadre section" id="capacites"><TeteSection titre="Nos capacités">Montants disponibles en francs CFA. La part accordée dépend de l’étude technique du risque.</TeteSection><Capacites /></section>
    <section className="cadre section"><TeteSection titre="Les six branches" /><Bento>{BRANCHES.map(b => <Tuile key={b.slug} fond="blanc" icone={b.icone} href={`/souscription/${b.slug}`} titre={b.nom} texte={b.resume} suite={`${enFr(b.montant)} ${unite(b.montant)} FCFA`} className="lg:col-span-4" />)}</Bento></section>
  </>);
}
