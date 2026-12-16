import Link from 'next/link';
import { CarteActu } from '@/components/Actus';
import { Capacites } from '@/components/Capacites';
import { Formations } from '@/components/Formations';
import { Globe } from '@/components/Globe';
import { Hero } from '@/components/Hero';
import { Bento, Bouton, TeteSection, Tuile } from '@/components/ui';
import { ACTUALITES } from '@/content/actualites';
import { NOTATION } from '@/content/site';

const REPERES = [
  ['2004', 'Création à Abidjan', '/groupe'], ['17,55 Md', 'FCFA de capital libéré', '/finances'], [`${NOTATION.long} / ${NOTATION.court}`, 'Notation Bloomfield 2025-2026', '/finances'],
  ['100+', 'Partenaires dans le monde', '/groupe'], ['4', 'Bureaux en Afrique', '/contact'],
];
const ATOUTS = [
  ['Un actionnariat diversifié', 'Des compagnies d’assurance et de réassurance de renommée internationale.'],
  ['Un conseil issu du métier', 'Des administrateurs professionnels de l’assurance et de la réassurance.'],
  ['Une direction pluridisciplinaire', 'Des dirigeants expérimentés, qui connaissent parfaitement les marchés.'],
];

export default function Accueil() {
  return (<>
    <Hero />

    <section aria-label="Repères" className="cadre pt-8"><ul className="grid grid-cols-2 border-y border-trait sm:grid-cols-3 lg:grid-cols-5">{REPERES.map(([n, t, h]) => <li key={t} className="max-lg:last:col-span-2 sm:max-lg:last:col-span-1"><Link href={h} className="group block py-4"><b className="block text-2xl font-semibold tracking-tight text-bleu">{n}</b><span className="text-[15px] text-gris group-hover:underline group-hover:underline-offset-4">{t}</span></Link></li>)}</ul></section>

    <section className="cadre section">
      <TeteSection titre="Ce que nous faisons">AVENI-RE apporte de la capacité aux cédantes et les accompagne sur le plan technique.</TeteSection>
      <Bento>
        <Tuile fond="blanc" icone="bouclier" href="/souscription" titre="Souscriptions facultatives" texte="Des capacités additionnelles au-delà de vos capacités automatiques, dans toutes les branches." suite="Placer une facultative" className="lg:col-span-4" />
        <Tuile fond="blanc" icone="journal" href="/souscription" titre="Souscriptions traités" texte="Depuis 2005, une participation aux programmes de réassurance de plusieurs compagnies, parfois comme apériteur en zone CIMA." suite="Parler d’un traité" className="lg:col-span-4" />
        <Tuile fond="blanc" icone="casque" href="/assistance-technique" titre="Assistance technique" texte="Visites de risques, cotations, séminaires et formations à la carte, menés par nos ingénieurs et réassureurs." suite="Découvrir l’assistance" className="sm:col-span-6 lg:col-span-4" />
      </Bento>
    </section>

    <section className="cadre section"><TeteSection titre="Nos capacités par branche">Montants disponibles en francs CFA. La part accordée dépend de l’étude technique du risque.</TeteSection><Capacites /></section>

    <section className="cadre section"><div className="sombre rounded-panneau bg-bleu p-5 lg:p-9">
      <h2 className="t-1">Pourquoi AVENI-RE</h2>
      <ul className="mt-5 grid gap-6 lg:grid-cols-3 lg:gap-9">{ATOUTS.map(([t, d]) => <li key={t} className="border-t-2 border-cobalt pt-4"><h3 className="t-2">{t}</h3><p className="mt-1.5 text-[#d3def4]">{d}</p></li>)}</ul>
    </div></section>

    <div className="cadre section"><Formations /></div>
    <section className="cadre section"><Globe /></section>

    <section className="cadre section">
      <TeteSection titre="Actualités" action={<Bouton href="/actualites" ton="lien" className="text-bleu">Toutes les actualités</Bouton>} />
      <Bento>{ACTUALITES.slice(0, 4).map((a, i) => <CarteActu key={a.slug} article={a} i={i} className="lg:col-span-3" />)}</Bento>
    </section>
  </>);
}
