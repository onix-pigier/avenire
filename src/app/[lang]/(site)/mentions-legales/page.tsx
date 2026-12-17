import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { CONTACT } from '@/content/site';
import { dico, langueDe, meta, type Langue, type Parametres } from '@/i18n';
import { Lien } from '@/i18n/Contexte';

const DESC = { fr: 'Éditeur, hébergement, crédits et protection des données personnelles sur le site d’AVENI-RE.', en: 'Publisher, hosting, credits and personal data protection on the AVENI-RE website.' };
export async function generateMetadata({ params }: Parametres): Promise<Metadata> { const l = await langueDe(params); return meta(l, '/mentions-legales', dico(l).pied.mentions, DESC[l]); }

/* Trame à faire relire par AVENI-RE et son conseil juridique. <Trou> marque ce que le site actuel ne dit pas. */
const Trou = ({ l, children }: { l: Langue; children: ReactNode }) => <mark className="rounded-md bg-clair px-2 py-0.5 text-bleu">{l === 'fr' ? 'à compléter' : 'to be completed'} : {children}</mark>;
const H = ({ id, children }: { id?: string; children: ReactNode }) => <h2 id={id} className="t-2 mt-9 text-bleu">{children}</h2>;
const siege = 'Immeuble AVENI-RE, Cocody II Plateaux 7ème Tranche, rue C23, îlot 263, 01 BP 2865 Abidjan 01';
const lien = 'underline underline-offset-4';

export default async function Mentions({ params }: Parametres) {
  const l = await langueDe(params);
  return (
    <article className="cadre pt-32 lg:pt-40"><h1 className="t-page text-bleu">{dico(l).pied.mentions}</h1>
      <div className="mt-2 grid max-w-[72ch] gap-3 text-lg">{l === 'fr' ? <>
        <H>Éditeur</H><p>AVENI-RE, société anonyme avec conseil d’administration au capital de 17 549 710 000 FCFA. RCCM CI-ABJ-2004-B-6513.</p><p>Siège : {siege}. {CONTACT.tel}, {CONTACT.email}.</p><p>Directeur de la publication : <Trou l={l}>nom et fonction</Trou></p>
        <H>Hébergement</H><p>Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis. <a href="https://vercel.com" target="_blank" rel="noreferrer" className={lien}>vercel.com</a>, privacy@vercel.com.</p>
        <H>Photos</H><p>Les photos de paysages, de chantiers et de bâtiments sont des images d’illustration créées par intelligence artificielle. Elles ne montrent ni les locaux, ni les équipes, ni les clients de la compagnie.</p>
        <H id="donnees">Données personnelles</H><p>Le formulaire recueille votre nom, votre compagnie, votre e-mail, votre pays, votre téléphone si vous le donnez, et votre message. Ces données servent à traiter votre demande.</p>
        <p>L’assistant traite les questions que vous écrivez pour y répondre. Le site ne les enregistre pas. Si le service d’intelligence artificielle est activé, elles sont transmises à son fournisseur. N’y écrivez pas d’informations confidentielles sur un dossier.</p>
        <p>Durée de conservation : <Trou l={l}>durée par type de demande</Trou></p>
        <p>En Côte d’Ivoire, la loi n° 2013-450 du 19 juin 2013 protège vos données et l’ARTCI en est l’autorité de contrôle. Vous pouvez demander l’accès, la rectification ou l’effacement à {CONTACT.email}. Déclaration ou autorisation ARTCI : <Trou l={l}>numéro</Trou></p>
        <H>Cookies</H><p>Le détail est dans la <Lien href="/cookies" className={lien}>politique de cookies</Lien>.</p>
      </> : <>
        <H>Publisher</H><p>AVENI-RE, a public limited company with a board of directors and a share capital of CFA francs 17,549,710,000. RCCM CI-ABJ-2004-B-6513.</p><p>Head office: {siege}. {CONTACT.tel}, {CONTACT.email}.</p><p>Publication director: <Trou l={l}>name and position</Trou></p>
        <H>Hosting</H><p>Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, United States. <a href="https://vercel.com" target="_blank" rel="noreferrer" className={lien}>vercel.com</a>, privacy@vercel.com.</p>
        <H>Photographs</H><p>The photographs of landscapes, sites and buildings are illustrations created with artificial intelligence. They do not show the company’s premises, teams or clients.</p>
        <H id="donnees">Personal data</H><p>The form collects your name, company, email, country, phone number if you give it, and your message. We use these details to handle your request.</p>
        <p>The assistant processes the questions you write in order to answer them. The site does not store them. If the artificial intelligence service is enabled, they are sent to its provider. Do not enter confidential information about a case.</p>
        <p>Retention period: <Trou l={l}>period for each type of request</Trou></p>
        <p>In Côte d’Ivoire, Law No. 2013-450 of 19 June 2013 protects your data, and ARTCI is the supervisory authority. You can ask for access, correction or deletion at {CONTACT.email}. ARTCI declaration or authorisation: <Trou l={l}>number</Trou></p>
        <H>Cookies</H><p>Details are in the <Lien href="/cookies" className={lien}>cookie policy</Lien>.</p>
      </>}</div></article>
  );
}
