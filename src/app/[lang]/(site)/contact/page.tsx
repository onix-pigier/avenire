import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Demande } from '@/components/Demande';
import { Donnees } from '@/components/Donnees';
import { SilhouetteFormulaire } from '@/components/Silhouettes';
import { Icone, Photo, TeteSection } from '@/components/ui';
import { BUREAUX, CONTACT, INTERLOCUTEURS } from '@/content/site';
import { branches, dico, langueDe, meta, type Parametres } from '@/i18n';
import { ariane } from '@/lib/seo';

export async function generateMetadata({ params }: Parametres): Promise<Metadata> { const l = await langueDe(params), t = dico(l).contact; return meta(l, '/contact', t.seo, t.description); }
const ligne = 'flex min-h-12 items-center gap-3 text-lg font-medium underline-offset-4 hover:underline';

export default async function Contact({ params }: Parametres) {
  const l = await langueDe(params), d = dico(l), t = d.contact;
  return (<>
    <Donnees d={ariane(l, [d.commun.menu.contact, '/contact'])} />
    <section className="cadre pt-32 lg:pt-40"><h1 className="t-page text-bleu">{t.titre}</h1><p className="mb-8 mt-3 text-balance text-lg text-gris lg:mb-11">{t.intro}</p>
      <div className="grid items-start gap-3 lg:grid-cols-[1fr_400px]">
        <Suspense fallback={<SilhouetteFormulaire />}><Demande noms={Object.fromEntries(branches(l).map(b => [b.slug, b.nom]))} /></Suspense>
        <aside className="grid gap-3 sm:grid-cols-2 lg:sticky lg:top-30 lg:grid-cols-1">
          <div className="sombre overflow-hidden rounded-panneau bg-bleu"><div className="relative h-44"><Photo nom="conseil" tailles="400px" cadrage="60% 50%" /></div><div className="p-7"><h2 className="t-2 mb-2">{t.direct}</h2><a href={CONTACT.telLien} className={ligne}><Icone nom="tel" />{CONTACT.tel}</a><a href={`mailto:${CONTACT.email}`} className={ligne}><Icone nom="bulle" />{CONTACT.email}</a></div></div>
          <div className="rounded-panneau bg-fond p-7"><h2 className="t-2 text-bleu">{t.interlocuteurs}</h2><ul className="mt-3 divide-y divide-trait">{INTERLOCUTEURS.map(p => <li key={p.email} className="py-4 last:pb-0"><span className="text-gris">{t.domaines[p.domaine]}</span><b className="block text-lg font-semibold">{p.nom}</b><a href={`mailto:${p.email}`} className="inline-flex min-h-10 items-center text-bleu underline decoration-orange decoration-2 underline-offset-4 hover:decoration-bleu">{p.email}</a></li>)}</ul></div>
        </aside>
      </div></section>
    <section className="cadre section"><TeteSection titre={t.bureaux} /><ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{BUREAUX.map(b => <li key={b.ville} className="flex flex-col rounded-tuile bg-fond p-6 lg:p-7"><h3 className="t-1 text-[34px] text-bleu">{b.ville}</h3><p className="mt-1 font-medium">{t.roles[b.role]}</p><p className="mt-4 text-gris">{b.adresse}</p>{b.responsable && <p className="mt-3">{b.responsable}</p>}<a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${b.adresse}, ${b.ville}`)}`} target="_blank" rel="noreferrer" className="mt-auto inline-flex min-h-11 items-end pt-5 font-semibold text-bleu underline decoration-orange decoration-2 underline-offset-4 hover:decoration-bleu">{t.itineraire}</a></li>)}</ul></section>
  </>);
}
