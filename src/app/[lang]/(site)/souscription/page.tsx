import type { Metadata } from 'next';
import { Branches } from '@/components/Branches';
import { Donnees } from '@/components/Donnees';
import { Bento, Bouton, TetePage, TeteSection, Tuile } from '@/components/ui';
import { branches, dico, langueDe, meta, type Parametres } from '@/i18n';
import { ariane } from '@/lib/seo';

export async function generateMetadata({ params }: Parametres): Promise<Metadata> { const l = await langueDe(params), t = dico(l).souscription; return meta(l, '/souscription', t.seo, t.description); }

export default async function Souscription({ params }: Parametres) {
  const l = await langueDe(params), d = dico(l), t = d.souscription, b = branches(l);
  return (<>
    <Donnees d={ariane(l, [d.commun.menu.souscription, '/souscription'])} />
    <TetePage photo="port" cadrage="70% 40%" titre={t.titre} intro={t.intro} action={<><Bouton href="/contact" ton="principal">{d.commun.nav.soumettre}</Bouton><Bouton href="#capacites">{t.voir}</Bouton></>} />
    <section className="cadre section"><Bento>
      <Tuile fond="clair" icone="bouclier" href="/contact?objet=facultative" titre={d.accueil.facultatives.titre} texte={t.facultatives} suite={t.placer} className="sm:col-span-6 lg:col-span-6" />
      <Tuile fond="clair" icone="journal" href="/contact?objet=traite" titre={d.accueil.traites.titre} texte={t.traites} suite={t.parler} className="sm:col-span-6 lg:col-span-6" />
    </Bento></section>
    <section className="cadre section" id="capacites"><TeteSection titre={t.capacites}>{d.accueil.branchesTexte}</TeteSection><Branches branches={b} /></section>
    <section className="cadre section"><TeteSection titre={t.toutes} /><Bento>{b.map(x => <Tuile key={x.slug} icone={x.icone} href={`/souscription/${x.slug}`} titre={x.nom} texte={x.resume} suite={`${x.montantTexte} ${x.unite} ${d.commun.capacite.devise}`} className="lg:col-span-4" />)}</Bento></section>
  </>);
}
