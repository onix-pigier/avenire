import type { Metadata } from 'next';
import { Donnees } from '@/components/Donnees';
import { Formations } from '@/components/Formations';
import { Bento, Bouton, Icone, Photo, TetePage, TeteSection, Tuile } from '@/components/ui';
import { dico, langueDe, meta, type Parametres } from '@/i18n';
import { ariane } from '@/lib/seo';

export async function generateMetadata({ params }: Parametres): Promise<Metadata> { const l = await langueDe(params), t = dico(l).assistance; return meta(l, '/assistance-technique', t.seo, t.description, '/photos/visite.jpg'); }
const ICONES = ['casque', 'alerte', 'bouclier'] as const;

export default async function Assistance({ params }: Parametres) {
  const l = await langueDe(params), d = dico(l), t = d.assistance;
  return (<>
    <Donnees d={ariane(l, [d.commun.menu.assistance, '/assistance-technique'])} />
    <TetePage photo="visite" cadrage="60% 34%" titre={t.titre} intro={t.intro} action={<><Bouton href="/contact?objet=visite" ton="principal">{t.visite}</Bouton><Bouton href="#formations">{t.voir}</Bouton></>} />
    <section className="cadre section"><TeteSection titre={t.visites}>{t.visitesTexte}</TeteSection>
      <div className="grid gap-3 lg:grid-cols-[1fr_1.15fr]"><div className="relative min-h-80 overflow-hidden rounded-panneau"><Photo nom="entrepot" tailles="(min-width:1024px) 45vw, 100vw" cadrage="20% 50%" parallaxe /></div>
        <ol className="grid gap-3">{t.etapes.map(([n, x], i) => <li key={n} className="flex items-center gap-5 rounded-tuile bg-fond p-6 lg:gap-7 lg:p-8"><span className="grid size-16 shrink-0 place-items-center rounded-full bg-bleu text-white"><Icone nom={ICONES[i]} className="size-7" /></span><div><h3 className="t-2 text-bleu">{n}</h3><p className="mt-1.5 text-gris">{x}</p></div></li>)}</ol></div></section>
    <section className="cadre section" id="cotation"><TeteSection titre={t.appui} /><Bento>
      <Tuile fond="clair" icone="calcul" href="/contact?objet=facultative" titre={t.cotation[0]} texte={t.cotation[1]} suite={t.cotation[2]} className="sm:col-span-6 lg:col-span-7" />
      <Tuile icone="balance" titre={t.encadrement[0]} texte={t.encadrement[1]} className="sm:col-span-6 lg:col-span-5" />
      <Tuile icone="globe" titre={t.seminaires[0]} texte={t.seminaires[1]} className="sm:col-span-6 lg:col-span-5" />
      <Tuile href="/contact?objet=formation" titre={t.carte[0]} texte={t.carte[1]} suite={t.carte[2]} className="min-h-80 sm:col-span-6 max-lg:pb-58 lg:col-span-7 lg:pr-[50%]"><div className="absolute inset-x-3 bottom-3 h-48 overflow-hidden rounded-[20px] lg:inset-y-3 lg:left-auto lg:h-auto lg:w-[45%]"><Photo nom="formation" tailles="(min-width:1024px) 30vw, 100vw" cadrage="80% 80%" /></div></Tuile>
    </Bento></section>
    <div id="formations" className="cadre section"><Formations liste={d.formations} titre={d.accueil.formations} texte={d.accueil.formationsTexte} /></div>
  </>);
}
