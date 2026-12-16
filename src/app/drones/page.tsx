import type { Metadata } from 'next';
import { Accordeon } from '@/components/Accordeon';
import { Bouton, TetePage, TeteSection } from '@/components/ui';
import { FAQ_DRONES } from '@/content/site';

export const metadata: Metadata = { title: 'Assurer un drone', description: 'Risques, garanties et réglementation des drones en Afrique.' };
export default function Drones() {
  return (<>
    <TetePage titre="Peut-on assurer un drone ?" intro="Oui. Nous aidons les assureurs africains à créer des produits adaptés aux usages locaux." action={<Bouton href="/contact?objet=facultative" ton="orange">Parler d’un produit</Bouton>}>
      <svg viewBox="0 0 600 400" aria-hidden className="absolute -bottom-12 -right-16 hidden w-[50%] lg:block"><circle cx="300" cy="330" r="190" fill="#1a4fc0" /><g className="animate-[vol_5s_ease-in-out_infinite_alternate]"><g fill="#fff"><rect x="216" y="134" width="168" height="44" rx="22" /><path d="M228 142 130 120v12l94 30zM372 142l98-22v12l-94 30z" /><rect x="112" y="106" width="36" height="30" rx="8" /><rect x="452" y="106" width="36" height="30" rx="8" /></g><g fill="#eb6d32"><rect x="40" y="96" width="180" height="9" rx="4.500" /><rect x="380" y="96" width="180" height="9" rx="4.500" /></g><path d="M240 176l-18 54M360 176l18 54" stroke="#fff" strokeWidth="9" strokeLinecap="round" /><rect x="272" y="176" width="56" height="44" rx="14" fill="#0a0f1c" /><circle cx="300" cy="198" r="13" fill="#8fb1f3" /></g></svg>
    </TetePage>
    <section className="cadre section"><TeteSection titre="Vos questions">Surveillance de sites, cartographie, livraison : les drones se multiplient, les polices suivent.</TeteSection><Accordeon items={FAQ_DRONES} /></section>
  </>);
}
