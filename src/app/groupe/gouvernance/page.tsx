import type { Metadata } from 'next';
import { Bento, Bouton, TetePage, TeteSection, Tuile } from '@/components/ui';
import { CONSEIL } from '@/content/site';

export const metadata: Metadata = { title: 'Gouvernance', description: 'Assemblée générale, conseil d’administration et direction générale.' };
const ORGANES = [['Assemblée générale', 'Organe souverain, elle exerce les pouvoirs que lui réservent les statuts.'], ['Conseil d’administration', 'Il fixe la stratégie et supervise, avec des membres nommés sur critères.'], ['Direction générale', 'Elle gère la compagnie et met en œuvre les décisions du conseil.']];
const personne = 'flex min-h-11 items-center justify-between gap-3';

export default function Gouvernance() {
  return (<>
    <TetePage icone="balance" titre="Gouvernance" intro="Trois organes et deux comités spécialisés, pour des rôles séparés et un pilotage transparent." parent={{ nom: 'Le groupe', href: '/groupe' }} action={<Bouton href="/contact?objet=documents" ton="principal">Demander les statuts</Bouton>} />
    <section className="cadre section"><Bento>{ORGANES.map(([t, d]) => <Tuile key={t} titre={t} texte={d} className="lg:col-span-4" />)}</Bento></section>
    <section className="cadre section"><TeteSection titre="Le conseil d’administration">Présidé par {CONSEIL.president}, il s’appuie sur deux comités.</TeteSection>
      <Bento>{CONSEIL.comites.map(c => <Tuile key={c.nom} fond="blanc" titre={c.nom} className="lg:col-span-6"><ul className="mt-3 divide-y divide-trait"><li className={personne}><b className="font-semibold">{c.president}</b><span className="text-sm text-gris">Président</span></li>{c.membres.map(m => <li key={m} className={personne}>{m}<span className="text-sm text-gris">Membre</span></li>)}</ul></Tuile>)}</Bento></section>
  </>);
}
