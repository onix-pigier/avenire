import type { Metadata } from 'next';
import { Accordeon } from '@/components/Accordeon';
import { Bouton, TetePage, TeteSection } from '@/components/ui';
import { FAQ_DRONES } from '@/content/site';

export const metadata: Metadata = { title: 'Assurer un drone', description: 'Risques, garanties et réglementation des drones en Afrique.' };
export default function Drones() {
  return (<>
    <TetePage titre="Peut-on assurer un drone ?" intro="Oui. Nous aidons les assureurs africains à créer des produits adaptés aux usages locaux." action={<Bouton href="/contact?objet=facultative" ton="principal">Parler d’un produit</Bouton>} />
    <section className="cadre section"><TeteSection titre="Vos questions">Surveillance de sites, cartographie, livraison : les drones se multiplient, les polices suivent.</TeteSection><Accordeon items={FAQ_DRONES} /></section>
  </>);
}
