import type { Metadata } from 'next';
import { Donnees } from '@/components/Donnees';
import { Globe } from '@/components/Globe';
import { Bento, Bouton, LienTexte, TetePage, TeteSection, Tuile } from '@/components/ui';
import { DIRECTION } from '@/content/site';
import { dico, langueDe, meta, type Parametres } from '@/i18n';
import { ariane } from '@/lib/seo';

export async function generateMetadata({ params }: Parametres): Promise<Metadata> { const l = await langueDe(params), t = dico(l).apropos; return meta(l, '/a-propos', t.seo, t.description); }
const initiales = (n: string) => { const m = n.split(' '); return m[0][0] + m[m.length - 1][0]; };
const ICONES = ['barres', 'balance', 'globe'] as const;

export default async function APropos({ params }: Parametres) {
  const l = await langueDe(params), d = dico(l), t = d.apropos;
  return (<>
    <Donnees d={ariane(l, [d.commun.menu.apropos, '/a-propos'])} />
    <TetePage photo="immeuble" cadrage="50% 55%" titre={t.titre} intro={t.intro} action={<><Bouton href="/a-propos/mot-du-fondateur">{t.fondateur}</Bouton><Bouton href={`/documents/depliant-${l}`}>{t.depliant}</Bouton></>} />
    <section className="cadre section"><TeteSection titre={t.parcours}>{d.accueil.apropos.texte}</TeteSection>
      <ol className="grid gap-y-8 sm:grid-cols-2 lg:grid-cols-5">{t.etapes.map(([an, x], i) => <li key={an} className="relative border-l-2 border-clair pl-6 lg:border-l-0 lg:border-t-2 lg:pl-0 lg:pr-8 lg:pt-8"><span aria-hidden className={`absolute -left-[9px] top-2 size-4 rounded-full border-3 border-white lg:-top-[9px] lg:left-0 ${i === t.etapes.length - 1 ? 'bg-ciel' : 'bg-orange'}`} /><p className="t-num text-[clamp(38px,3.4vw,52px)] text-bleu">{an}</p><p className="mt-3 max-w-[26ch] leading-snug text-gris">{x}</p></li>)}</ol></section>
    <section className="cadre section"><TeteSection titre={t.forces} /><Bento>{t.atouts.map(([a, x], i) => <Tuile key={a} fond={i === 0 ? 'bleu' : 'gris'} icone={ICONES[i]} titre={a} texte={x} className="min-h-70 last:sm:col-span-6 lg:col-span-4 lg:last:col-span-4" />)}</Bento></section>
    <section className="cadre section"><TeteSection titre={t.direction} action={<LienTexte href="/a-propos/gouvernance" className="text-bleu">{t.gouvernance}</LienTexte>} />
      <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3">{DIRECTION.map((p, i) => <li key={p.nom} className={`flex items-center gap-4 rounded-tuile p-5 leading-tight lg:flex-col lg:items-start lg:justify-between lg:gap-10 lg:p-7 ${i ? 'bg-fond' : 'bg-clair lg:col-span-2'}`}><span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-full bg-bleu font-semibold text-white">{initiales(p.nom)}</span><span><b className="t-2 block text-bleu">{p.nom}</b><span className="mt-1 block text-gris">{t.roles[p.role]}</span></span></li>)}</ul></section>
    <section className="cadre section"><Globe titre={d.accueil.globe} texte={d.accueil.globeTexte} /></section>
  </>);
}
