import type { Metadata } from 'next';
import { Accordeon } from '@/components/Accordeon';
import { Donnees } from '@/components/Donnees';
import { Bouton, TetePage } from '@/components/ui';
import { dico, langueDe, meta, type Parametres } from '@/i18n';
import { ariane } from '@/lib/seo';

export async function generateMetadata({ params }: Parametres): Promise<Metadata> { const l = await langueDe(params), t = dico(l).drones; return meta(l, '/drones', t.seo, t.description, '/photos/drone.jpg'); }
export default async function Drones({ params }: Parametres) {
  const l = await langueDe(params), t = dico(l).drones;
  return (<>
    <Donnees d={ariane(l, [t.titre, '/drones'])} />
    <Donnees d={{ '@context': 'https://schema.org', '@type': 'FAQPage', inLanguage: l, mainEntity: t.faq.map(([q, r]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: r } })) }} />
    <TetePage photo="drone" cadrage="60% 40%" titre={t.titre} intro={t.intro} action={<Bouton href="/contact?objet=facultative" ton="principal">{t.parler}</Bouton>} />
    <section className="cadre section grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16"><div className="lg:sticky lg:top-32 lg:self-start"><h2 className="t-1 text-bleu">{t.questions}</h2><p className="mt-4 text-lg leading-snug text-gris">{t.questionsTexte}</p></div><Accordeon items={t.faq} /></section>
  </>);
}
