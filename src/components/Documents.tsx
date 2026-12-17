import Image from 'next/image';
import type { Document } from '@/content/site';
import { dico, type Langue } from '@/i18n';
import { Lien } from '@/i18n/Contexte';
import { ficheDocument } from '@/lib/documents';
import { Icone } from './ui';

/** Carte d'un document : sa vraie couverture, puis lire ou télécharger. */
export function CarteDocument({ document: d, l }: { document: Document; l: Langue }) {
  const t = dico(l).documents, f = ficheDocument(d, l);
  return (
    <li className="group flex flex-col overflow-hidden rounded-tuile bg-fond">
      <Lien href={`/documents/${d.slug}`} tabIndex={-1} aria-hidden className="relative block h-60 overflow-hidden bg-clair">
        {f.couverture ? <Image src={f.couverture} alt="" width={1100} height={1556} sizes="240px" className="absolute left-1/2 top-9 h-auto w-[56%] -translate-x-1/2 -rotate-3 rounded-md bg-white shadow-[0_14px_34px_#071d4940] transition-[rotate,translate] duration-500 ease-ressort group-hover:-translate-y-3 group-hover:rotate-0" /> : <Icone nom="journal" className="absolute inset-0 m-auto size-16 stroke-1 text-bleu" />}
      </Lien>
      <div className="flex flex-1 flex-col p-5 lg:p-6"><p className="text-[15px] text-gris">{f.genre}</p>
        <h3 className="t-2 mt-1 text-bleu"><Lien href={`/documents/${d.slug}`} className="-my-2.5 block py-2.5 underline-offset-4 hover:underline hover:decoration-orange hover:decoration-2">{f.nom}</Lien></h3><p className="mt-1.5 leading-snug text-gris">{f.detail}</p>
        <p className="mb-5 mt-3 text-[15px] text-gris">{f.infos}</p>
        <div className="mt-auto flex gap-2"><Lien href={`/documents/${d.slug}`} aria-label={`${t.lire} : ${f.nom}`} className="flex h-12 flex-1 items-center justify-center rounded-full bg-bleu px-4 font-semibold text-white transition-colors hover:bg-cobalt">{t.lire}</Lien>
          {f.pdf && <a href={f.pdf} download={f.fichier} aria-label={`${t.telecharger} : ${f.nom}`} className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full px-3 font-semibold text-bleu shadow-[inset_0_0_0_1.5px_currentColor] transition-colors hover:bg-bleu hover:text-white">{t.telecharger}</a>}</div></div>
    </li>
  );
}
