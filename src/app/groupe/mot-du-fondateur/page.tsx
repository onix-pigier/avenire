import type { Metadata } from 'next';
import { Bouton, TetePage } from '@/components/ui';

export const metadata: Metadata = { title: 'Le mot du fondateur' };
/* La lettre est signée : elle est résumée à la troisième personne, pas réécrite à sa place.
   Pour publier le texte intégral, remplacer les paragraphes ci-dessous avec l'accord d'AVENI-RE. */
const IDEES = [
  ['Une ambition technique', 'Proposer des solutions robustes, adaptées aux marchés africains, avec la confiance et la rigueur comme méthode.'],
  ['Anticiper', 'Les risques se compliquent et se relient entre eux. Le choix de la compagnie est d’investir dans les compétences et la technologie.'],
  ['Tenir dans la durée', 'Le parcours a connu des obstacles. Les équipes, les partenaires et les investisseurs ont permis de les passer.'],
];
export default function Mot() {
  return (<>
    <TetePage fond="orange" titre="Bâtir ici, avec ceux d’ici" intro="Seybatou Aw a fondé la compagnie et préside son conseil d’administration." parent={{ nom: 'Le groupe', href: '/groupe' }}>
      <svg viewBox="0 0 600 560" aria-hidden className="absolute bottom-0 right-0 hidden h-[86%] lg:block"><circle cx="380" cy="230" r="170" fill="#ffd8c4" /><path d="M60 560V360h90v200zM180 560V230h110v330zM320 560V120l60-60 60 60v440zM470 560V290h130v270z" fill="#0c2f70" /><path d="M250 230h40v330h-40zM380 60l60 60v440h-60zM120 360h30v200h-30zM555 290h45v270h-45z" fill="#071d49" /><path d="M200 260h30v30h-30zM200 320h30v30h-30zM200 380h30v30h-30zM200 440h30v30h-30zM338 150h26v30h-26zM338 210h26v30h-26zM338 330h26v30h-26zM490 320h26v26h-26zM490 440h26v26h-26zM80 390h22v22H80z" fill="#ffd8c4" /><path d="M338 270h26v30h-26zM490 380h26v26h-26zM80 440h22v22H80z" fill="#eb6d32" /></svg>
    </TetePage>
    <section className="cadre section"><div className="grid gap-12 px-2 lg:grid-cols-[1.2fr_1fr] lg:gap-20 lg:px-7">
      <figure><blockquote className="t-1 text-bleu">« L’Afrique a les ressources humaines, la vision et le savoir-faire »</blockquote><figcaption className="mt-7 text-lg text-gris">Seybatou Aw, fondateur</figcaption></figure>
      <div className="grid content-start gap-8">{IDEES.map(([t, d]) => <div key={t}><h2 className="t-2">{t}</h2><p className="mt-3 text-lg text-gris">{d}</p></div>)}<Bouton href="/groupe/gouvernance">Voir la gouvernance</Bouton></div>
    </div></section>
  </>);
}
