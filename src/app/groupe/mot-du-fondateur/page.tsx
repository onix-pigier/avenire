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
    <TetePage titre="Le mot du fondateur" intro="Seybatou Aw a fondé la compagnie et préside son conseil d’administration." parent={{ nom: 'Le groupe', href: '/groupe' }} />
    <section className="cadre section"><div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
      <figure className="self-start border-l-3 border-orange pl-5"><blockquote className="t-1 text-bleu">« L’Afrique a les ressources humaines, la vision et le savoir-faire »</blockquote><figcaption className="mt-3 text-gris">Seybatou Aw, fondateur</figcaption></figure>
      <div className="grid content-start gap-5">{IDEES.map(([t, d]) => <div key={t}><h2 className="t-2 text-bleu">{t}</h2><p className="mt-1 text-gris">{d}</p></div>)}<Bouton href="/groupe/gouvernance" className="mt-1 text-bleu">Voir la gouvernance</Bouton></div>
    </div></section>
  </>);
}
