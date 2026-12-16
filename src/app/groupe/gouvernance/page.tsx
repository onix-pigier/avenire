import type { Metadata } from 'next';
import { Bento, Bouton, TetePage, TeteSection, Tuile } from '@/components/ui';
import { CONSEIL } from '@/content/site';

export const metadata: Metadata = { title: 'Gouvernance', description: 'Assemblée générale, conseil d’administration et direction générale.' };
const ORGANES = [['Assemblée générale', 'Organe souverain, elle exerce les pouvoirs que lui réservent les statuts.'], ['Conseil d’administration', 'Il fixe la stratégie et supervise, avec des membres nommés sur critères.'], ['Direction générale', 'Elle gère la compagnie et met en œuvre les décisions du conseil.']];
const personne = 'flex h-14 items-center justify-between rounded-full bg-white px-5 text-noir';

export default function Gouvernance() {
  return (<>
    <TetePage fond="noir" titre="Qui décide, qui contrôle" intro="Trois organes, deux comités spécialisés et des rôles séparés." parent={{ nom: 'Le groupe', href: '/groupe' }} action={<Bouton href="/contact?objet=documents" ton="orange">Demander les statuts</Bouton>}>
      <div aria-hidden className="absolute bottom-0 right-11 hidden w-[42%] gap-3 lg:grid">{['Assemblée générale', 'Conseil d’administration', 'Direction générale'].map((o, i) => <div key={o} className={`grid h-32 place-items-center text-2xl font-[560] tracking-tight ${['mx-[24%] rounded-full bg-orange text-noir', 'mx-[12%] rounded-full bg-vif', 'rounded-t-panneau bg-clair text-noir'][i]}`}>{o}</div>)}</div>
    </TetePage>
    <section className="cadre section"><Bento>{ORGANES.map(([t, d], i) => <Tuile key={t} fond={(['orange', 'bleu', 'clair'] as const)[i]} titre={t} texte={d} className="min-h-75 lg:col-span-4" />)}</Bento></section>
    <section className="cadre section"><TeteSection titre="Le conseil">Présidé par {CONSEIL.president}, il s’appuie sur deux comités.</TeteSection>
      <Bento>{CONSEIL.comites.map((c, i) => <Tuile key={c.nom} fond={i ? 'peche' : 'vif'} titre={c.nom} className="lg:col-span-6"><ul className="mt-auto grid gap-1.5 pt-9"><li className={personne}><b className="font-[560]">{c.president}</b><span className="text-sm text-gris">Président</span></li>{c.membres.map(m => <li key={m} className={personne}>{m}<span className="text-sm text-gris">Membre</span></li>)}</ul></Tuile>)}</Bento></section>
  </>);
}
