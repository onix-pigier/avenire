import type { Metadata } from 'next';
import { GererCookies } from '@/components/Cookies';
import { dico, langueDe, meta, type Parametres } from '@/i18n';

const T = {
  fr: { desc: 'Les cookies utilisés par le site d’AVENI-RE, leur rôle, leur durée et comment changer d’avis.', intro: 'Un cookie est un petit fichier gardé par votre navigateur. Ce site en utilise deux de son côté. YouTube peut en ajouter si vous acceptez ses vidéos.', tete: ['Nom', 'Déposé par', 'Rôle', 'Durée'],
    lignes: [['aveni_choix', 'Ce site', 'Retient votre réponse à la fenêtre sur les cookies.', 'Six mois'], ['aveni_langue', 'Ce site', 'Retient la langue que vous avez choisie, pour ouvrir l’accueil dans cette langue à la prochaine visite. Absent tant que vous n’avez rien choisi.', 'Six mois'], ['Cookies de YouTube', 'YouTube (Google)', 'Lecture des vidéos. Seulement après votre accord, et sur le domaine youtube-nocookie.com.', 'Fixée par YouTube']],
    session: 'Le site note aussi, le temps de la visite, que l’écran d’ouverture a déjà été vu. Cette note reste dans votre navigateur et disparaît quand vous fermez l’onglet.', changer: 'Changer d’avis', texte: 'Vous pouvez modifier votre choix à tout moment, ici ou depuis le bas de chaque page.' },
  en: { desc: 'The cookies used by the AVENI-RE website, what they do, how long they last and how to change your mind.', intro: 'A cookie is a small file kept by your browser. This site uses two of its own. YouTube may add others if you accept its videos.', tete: ['Name', 'Set by', 'Purpose', 'Duration'],
    lignes: [['aveni_choix', 'This site', 'Remembers your answer to the cookie window.', 'Six months'], ['aveni_langue', 'This site', 'Remembers the language you chose, so the home page opens in it on your next visit. Not set until you choose one.', 'Six months'], ['YouTube cookies', 'YouTube (Google)', 'Video playback. Only with your consent, and on the youtube-nocookie.com domain.', 'Set by YouTube']],
    session: 'During your visit, the site also notes that you have already seen the opening screen. This note stays in your browser and disappears when you close the tab.', changer: 'Changing your mind', texte: 'You can change your choice at any time, here or from the bottom of any page.' },
};
export async function generateMetadata({ params }: Parametres): Promise<Metadata> { const l = await langueDe(params); return meta(l, '/cookies', dico(l).commun.cookies.page, T[l].desc); }

export default async function PageCookies({ params }: Parametres) {
  const l = await langueDe(params), t = T[l];
  return (
    <article className="cadre pt-32 text-lg lg:pt-40"><h1 className="t-page text-bleu">{dico(l).commun.cookies.page}</h1><p className="mt-5 max-w-[68ch] text-gris">{t.intro}</p>
      <div role="region" tabIndex={0} aria-label={dico(l).commun.cookies.page} className="mt-8 overflow-x-auto rounded-tuile border border-trait"><table className="w-full min-w-[640px] text-left text-base"><thead className="bg-fond text-bleu"><tr>{t.tete.map(x => <th key={x} scope="col" className="px-5 py-4 font-semibold">{x}</th>)}</tr></thead><tbody>{t.lignes.map(x => <tr key={x[0]} className="border-t border-trait align-top">{x.map((y, i) => i ? <td key={y} className="px-5 py-4">{y}</td> : <th key={y} scope="row" className="px-5 py-4 font-semibold">{y}</th>)}</tr>)}</tbody></table></div>
      <p className="mt-6 max-w-[68ch]">{t.session}</p><h2 className="t-2 mt-10 text-bleu">{t.changer}</h2><p className="mb-5 mt-2">{t.texte}</p><GererCookies className="inline-flex h-13 items-center rounded-full bg-bleu px-6 text-[17px] font-semibold text-white transition-colors hover:bg-cobalt" />
    </article>
  );
}
