import type { Metadata } from 'next';
import { CarteActu } from '@/components/Actus';
import { Bento, TeteSection } from '@/components/ui';
import { Video } from '@/components/Video';
import { ACTUALITES } from '@/content/actualites';
import { VIDEOS } from '@/content/site';

export const metadata: Metadata = { title: 'Actualités' };
export default function Actualites() {
  return (<>
    <section className="cadre pt-26 lg:pt-30"><h1 className="t-page mb-5 text-bleu lg:mb-7">Actualités</h1>
      <Bento>{ACTUALITES.map((a, i) => <CarteActu key={a.slug} article={a} i={i} className={'lg:col-span-4'} />)}</Bento></section>
    <section className="cadre section"><TeteSection titre="En vidéo" /><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{VIDEOS.map((v, i) => <Video key={v.id} {...v} className={''} />)}</div></section>
  </>);
}
