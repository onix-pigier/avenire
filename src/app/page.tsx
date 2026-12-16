import { CarteActu } from '@/components/Actus';
import { Anneau } from '@/components/Anneau';
import { Capacites } from '@/components/Capacites';
import { Formations } from '@/components/Formations';
import { Globe } from '@/components/Globe';
import { Hero } from '@/components/Hero';
import { Bento, Bouton, CarteVolante, Icone, TeteSection, Tuile } from '@/components/ui';
import { ACTUALITES } from '@/content/actualites';
import { BUREAUX, CAPITAL } from '@/content/site';

const pastille = 'rounded-full bg-white px-3.5 py-1.5 text-[15px] text-noir';

export default function Accueil() {
  return (<>
    <Hero />

    <section className="cadre section">
      <TeteSection titre="Nous portons une part de vos risques">Facultatives ou traités : des capacités en plus des vôtres, et des ingénieurs qui vont sur le terrain.</TeteSection>
      <Bento>
        <Tuile fond="bleu" href="/contact" titre="Un risque à placer, trois informations" texte="La demande part du téléphone, sans pièce jointe ni compte à créer." className="min-h-140 items-center text-center lg:col-span-4 lg:row-span-2">
          <div aria-hidden className="mx-auto -mb-38 mt-7.5 w-68 rounded-[46px] border-[9px] border-noir bg-white p-3.5 text-noir shadow-[0_0_0_2px_#3f5f9f] transition-transform duration-500 ease-ressort group-hover:-translate-y-4">
            <div className="mx-auto mb-5 h-6 w-21.5 rounded-full bg-noir" /><p className="mb-3.5 text-[25px] font-[560] leading-none tracking-tight">Votre<br />facultative</p>
            <div className="grid grid-cols-2 rounded-full bg-brume p-1 text-sm"><span className="rounded-full bg-white py-2 shadow">Facultative</span><span className="py-2">Traité</span></div>
            {[['Branche', 'Risques techniques'], ['Pays', 'Côte d’Ivoire'], ['Capitaux assurés', 'À préciser']].map(([a, b]) => <p key={a} className="mt-1.75 rounded-2xl bg-brume px-3.5 py-2 text-[15px]"><span className="block text-[13px] text-gris">{a}</span>{b}</p>)}
            <p className="mt-2.5 rounded-full bg-orange py-3.5 text-[15px] font-semibold">Envoyer</p><div className="h-42" />
          </div>
        </Tuile>
        <Tuile href="/souscription" titre="Facultatives" texte="Des capacités additionnelles au-delà de vos capacités automatiques, dans toutes les branches." className="min-h-82 lg:col-span-8">
          <span className="absolute -right-15 top-5 size-105 rounded-full bg-[#c5d8fb]" />
          <CarteVolante className="bottom-8 right-[calc(50%+10px)] -rotate-8 bg-white lg:right-50"><span className="text-sm text-gris">Incendie</span><b className="block text-[34px] font-[560] leading-none tracking-tighter">10 Md</b></CarteVolante>
          <CarteVolante className="bottom-17 right-5 rotate-7 bg-noir text-white lg:right-8"><span className="text-sm text-[#c3c9d6]">Responsabilité civile</span><b className="block text-[34px] font-[560] leading-none tracking-tighter">2 Md</b></CarteVolante>
        </Tuile>
        <Tuile fond="peche" href="/groupe" className="lg:col-span-3"><p className="t-num">100+</p><p className="mt-3">partenaires à travers le monde</p><p className="mt-auto flex flex-wrap gap-1.5 pt-6">{BUREAUX.map(b => <span key={b.ville} className={pastille}>{b.ville}</span>)}</p></Tuile>
        <Tuile fond="orange" href="/souscription" titre="Traités" texte="Présents depuis 2005 sur les programmes de plusieurs compagnies, et apériteur de certains en zone CIMA." className="min-h-82 lg:col-span-5"><CarteVolante className="bottom-8 right-8 -rotate-6 bg-white"><span className="text-sm text-gris">En zone CIMA</span><b className="block text-[34px] font-[560] leading-none tracking-tighter">Apériteur</b></CarteVolante></Tuile>
        <Tuile fond="noir" href="/assistance-technique" titre="Visites de risques" texte="Nos ingénieurs auditent la sécurité du site, évaluent sa vulnérabilité et recommandent les mesures correctives." className="min-h-80 lg:col-span-6"><CarteVolante className="bottom-6.5 right-7 flex -rotate-5 items-center gap-3 rounded-full! bg-white py-3! pl-3! text-noir"><span className="grid size-13 place-items-center rounded-full bg-orange"><Icone nom="casque" /></span>Sur simple demande</CarteVolante></Tuile>
        <Tuile href="/finances" titre="Un capital porté par le métier" texte="75 % détenus par des assureurs et des réassureurs." className="lg:col-span-6">
          <p className="mt-6 flex flex-wrap gap-1.5 lg:mt-auto lg:flex-col lg:items-start">{CAPITAL.map(c => <span key={c.nom} className={pastille}>{c.part} % {c.nom.toLowerCase()}</span>)}</p>
          <div className="-mb-6 mt-5 rounded-t-tuile bg-white p-5 lg:absolute lg:-bottom-4 lg:right-6 lg:mb-0 lg:w-62 lg:pb-9"><Anneau className="mx-auto w-42" /></div>
        </Tuile>
      </Bento>
    </section>

    <section className="cadre section"><TeteSection titre="Nos capacités, branche par branche">Montants disponibles en francs CFA, avec les garanties que nous réassurons.</TeteSection><Capacites /></section>
    <div className="pt-[clamp(32px,5vw,64px)]"><Formations defile /></div>
    <section className="cadre pt-[clamp(32px,5vw,64px)]"><Globe /></section>

    <section className="cadre section">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-5 px-2 lg:mb-14 lg:px-7"><h2 className="t-1">Actualités</h2><Bouton href="/actualites">Toutes les actualités</Bouton></div>
      <Bento>{ACTUALITES.slice(0, 4).map((a, i) => <CarteActu key={a.slug} article={a} i={i} className="lg:col-span-3" />)}</Bento>
    </section>
  </>);
}
