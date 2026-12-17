import type { Metadata } from 'next';
import { Une } from '@/components/Actus';
import { Branches } from '@/components/Branches';
import { FormationsDefile } from '@/components/Formations';
import { Globe } from '@/components/Globe';
import { Hero } from '@/components/Hero';
import { Bento, Bouton, CarteVolante, Encoche, Icone, LienTexte, Photo, TeteSection, Tuile } from '@/components/ui';
import { branches, dico, langueDe, meta, type Parametres } from '@/i18n';

export async function generateMetadata({ params }: Parametres): Promise<Metadata> { const l = await langueDe(params), m = dico(l).meta; return meta(l, '/', m.titre, m.description); }

const Chiffre = ({ haut, bas }: { haut: string; bas: string }) => <><span className="block text-gris">{haut}</span><b className="block whitespace-nowrap text-[34px] font-[580] xl:text-[44px] leading-none tracking-tighter text-bleu">{bas}</b></>;

export default async function Accueil({ params }: Parametres) {
  const l = await langueDe(params), d = dico(l), t = d.accueil, b = branches(l), md = l === 'fr' ? 'Md' : 'bn';
  return (<>
    <Hero t={t} branches={b} />

    <section className="cadre section">
      <TeteSection titre={t.metier}>{t.metierTexte}</TeteSection>
      <Bento>
        <Tuile fond="bleu" href="/contact" titre={t.demande.titre} texte={t.demande.texte} className="min-h-155 sm:col-span-6 md:col-span-3 md:row-span-2 lg:col-span-5">
          <div aria-hidden className="mx-auto -mb-60 mt-8 w-full md:max-lg:mt-auto max-w-[290px] rounded-[48px] border-[9px] border-nuit bg-white p-4 text-encre shadow-[0_0_0_2px_#3f5f9f,0_30px_60px_#071d4980] transition-transform duration-700 ease-ressort group-hover:-translate-y-6">
            <div className="mx-auto mb-5 h-6 w-22 rounded-full bg-nuit" /><p className="t-2 mb-4 text-bleu">{t.demande.ecran}</p>
            {t.demande.champs.map(([a, v]) => <p key={a} className="mt-2 rounded-2xl bg-fond px-4 py-2.5 text-base font-medium leading-snug"><span className="block text-sm font-normal text-gris">{a}</span>{v}</p>)}
            <p className="mt-3 rounded-full bg-orange py-3.5 text-center font-semibold text-nuit">{t.demande.envoyer}</p><div className="h-48" />
          </div>
        </Tuile>
        <Tuile fond="clair" href="/souscription" titre={t.facultatives.titre} texte={t.facultatives.texte} suite={t.facultatives.suite} className="min-h-90 sm:col-span-6 md:col-span-3 max-lg:pb-48 lg:col-span-7 lg:pr-[46%]">
          <CarteVolante className="bottom-8 left-4 w-40 -rotate-7 bg-white sm:left-6 lg:bottom-auto lg:left-auto lg:right-18 lg:top-10 xl:right-34 xl:top-12 xl:w-50"><Chiffre haut={b[0].nom} bas={`10 ${md}`} /></CarteVolante>
          <CarteVolante className="bottom-16 right-5 w-40 rotate-6 bg-bleu text-white sm:max-md:left-52 sm:max-md:right-auto lg:bottom-12 lg:right-7 xl:right-9 xl:w-50 [&_*]:text-white"><Chiffre haut={b[3].nom} bas={`${b[3].montantTexte} ${md}`} /></CarteVolante>
        </Tuile>
        <Tuile fond="gris" href="/souscription" titre={t.traites.titre} texte={t.traites.texte} suite={t.traites.suite} className="min-h-84 sm:col-span-6 md:col-span-3 max-lg:pb-58 lg:col-span-7 lg:pr-[50%]">
          <div className="absolute inset-x-3 bottom-3 h-48 overflow-hidden rounded-[20px] lg:inset-y-3 lg:left-auto lg:h-auto lg:w-[45%]"><Photo nom="boulevard" tailles="(min-width:1024px) 30vw, 100vw" /></div>
          <CarteVolante className="bottom-8 right-8 -rotate-5 bg-white"><Chiffre haut={t.traites.carte[0]} bas={t.traites.carte[1]} /></CarteVolante>
        </Tuile>
        <article className="group relative sm:col-span-6 lg:col-span-12 lg:h-[560px]">
          <div className="relative h-80 overflow-clip rounded-panneau lg:h-full"><Photo nom="visite" tailles="100vw" parallaxe cadrage="60% 40%" /></div>
          <span aria-hidden className="absolute right-5 top-5 flex rotate-3 items-center gap-3 rounded-full bg-white py-2.5 pl-2.5 pr-6 text-lg font-semibold text-bleu shadow-[0_14px_30px_#071d4940] transition-[rotate] duration-500 ease-ressort group-hover:rotate-0 lg:right-9 lg:top-9"><span className="grid size-12 place-items-center rounded-full bg-orange text-nuit"><Icone nom="casque" /></span>{t.visites.carte}</span>
          <div className="relative bg-white px-1 pb-2 pt-6 lg:hidden"><h3 className="t-1 text-bleu">{t.visites.titre}</h3><p className="mb-5 mt-3 text-gris">{t.visites.texte}</p><Bouton href="/assistance-technique" className="text-bleu">{t.visites.bouton}</Bouton></div>
          <Encoche coin="bas-gauche" className="hidden w-[46%] pb-2 pr-10 pt-9 lg:block"><h3 className="t-1 text-bleu">{t.visites.titre}</h3><p className="mb-6 mt-4 max-w-[42ch] text-lg leading-snug text-gris">{t.visites.texte}</p><Bouton href="/assistance-technique" className="text-bleu">{t.visites.bouton}</Bouton></Encoche>
        </article>
      </Bento>
    </section>

    <section className="cadre section"><TeteSection titre={t.branches}>{t.branchesTexte}</TeteSection><Branches branches={b} /></section>

    <section id="a-propos" className="cadre section">
      <div className="grid items-stretch gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div className="flex flex-col justify-center lg:py-10"><h2 className="t-1 text-bleu">{t.apropos.titre}</h2><p className="mt-5 max-w-[54ch] text-pretty text-lg leading-relaxed text-gris">{t.apropos.texte}</p><div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3 text-bleu"><Bouton href="/a-propos">{t.apropos.bouton}</Bouton><LienTexte href="/finances">{t.apropos.finances}</LienTexte></div></div>
        <div className="relative min-h-100 lg:min-h-130"><div className="absolute inset-0 overflow-clip rounded-panneau"><Photo nom="immeuble" tailles="(min-width:1024px) 50vw, 100vw" parallaxe /></div><Encoche coin="bas-droite" className="pb-0 pl-8 pr-1 pt-6"><p className="t-num text-bleu">{t.apropos.faits[0][0]}</p><p className="mt-1.5 text-gris">{t.apropos.faits[0][1]}</p></Encoche></div>
      </div>
      <ul className="mt-9 grid grid-cols-2 gap-2.5 lg:mt-12 lg:grid-cols-4 lg:gap-3">{t.apropos.faits.slice(1).map(([n, x]) => <li key={x} className="rounded-tuile bg-fond p-5 lg:p-7"><b className="t-num block text-[clamp(32px,3.6vw,54px)] text-bleu">{n}</b><span className="mt-3 block leading-snug text-gris">{x}</span></li>)}</ul>
    </section>

    <div className="pt-[clamp(64px,7.4vw,116px)]"><FormationsDefile liste={d.formations} titre={t.formations} texte={t.formationsTexte} bouton={t.formationsBouton} /></div>

    <section className="cadre section"><Globe titre={t.globe} texte={t.globeTexte} /></section>

    <section className="cadre section"><div className="sombre relative flex flex-col overflow-clip rounded-panneau bg-nuit lg:min-h-155 lg:justify-center"><div className="relative h-72 sm:h-96 lg:absolute lg:inset-0 lg:h-auto"><Photo nom="cacao" nuit tailles="100vw" parallaxe cadrage="72% 50%" /></div><div className="relative p-6 sm:p-9 lg:max-w-[52%] lg:p-16"><h2 className="t-1">{t.engagement.titre}</h2><p className="mb-7 mt-5 text-lg leading-snug">{t.engagement.texte}</p><Bouton href="/engagements" ton="blanc">{t.engagement.bouton}</Bouton></div></div></section>

    <section className="cadre section"><TeteSection titre={t.actus} action={<LienTexte href="/actualites" className="text-bleu">{t.actusBouton}</LienTexte>} /><Une l={l} /></section>
  </>);
}
