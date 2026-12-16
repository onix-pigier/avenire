import type { Metadata } from 'next';
import { CarteActu } from '@/components/Actus';
import { Bento, TeteSection } from '@/components/ui';
import { Video } from '@/components/Video';
import { ACTUALITES } from '@/content/actualites';
import { VIDEOS } from '@/content/site';

export const metadata: Metadata = { title: 'Actualités' };
export default function Actualites() {
  return (<>
    <section className="cadre pt-32 lg:pt-40"><h1 className="t-geant mb-8 px-2 text-[clamp(50px,9vw,140px)] lg:mb-14 lg:px-7">Actualités</h1>
      <Bento>{ACTUALITES.map((a, i) => <CarteActu key={a.slug} article={a} i={i} className={i < 2 ? 'lg:col-span-6' : 'lg:col-span-4'} />)}</Bento></section>
    <section className="cadre section"><TeteSection titre="En vidéo" /><div className="grid gap-2 sm:gap-3 lg:grid-cols-4">{VIDEOS.map((v, i) => <Video key={v.id} {...v} className={i ? '' : 'min-h-90 lg:col-span-2 lg:row-span-2'} />)}</div></section>
  </>);
}
