import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { CONTACT } from '@/content/site';

export const metadata: Metadata = { title: 'Mentions légales et données personnelles' };
/* Trame à faire relire par AVENI-RE et son conseil juridique. <Trou> marque ce que le site actuel ne dit pas. */
const Trou = ({ children }: { children: ReactNode }) => <mark className="rounded bg-peche px-1.5">à compléter : {children}</mark>;
const H = ({ id, children }: { id?: string; children: ReactNode }) => <h2 id={id} className="t-2 mt-8">{children}</h2>;

export default function Mentions() {
  return (
    <article className="cadre pt-32 lg:pt-40"><h1 className="t-1 max-w-[14em] px-2 lg:px-7">Mentions légales et données personnelles</h1>
      <div className="mt-10 grid max-w-[70ch] gap-4 px-2 text-lg lg:px-7">
        <H>Éditeur</H>
        <p>AVENI-RE, société anonyme avec conseil d’administration au capital de 17 549 710 000 FCFA. RCCM CI-ABJ-2004-B-6513.</p>
        <p>Siège : immeuble AVENI-RE, Cocody II Plateaux 7ème Tranche, rue C23, îlot 263, 01 BP 2865 Abidjan 01. {CONTACT.tel}, {CONTACT.email}.</p>
        <p>Directeur de la publication : <Trou>nom et fonction</Trou></p>
        <H>Hébergement</H><p><Trou>nom, adresse et téléphone de l’hébergeur</Trou></p>
        <H id="donnees">Données personnelles</H>
        <p>Le formulaire recueille votre nom, votre compagnie, votre e-mail, votre pays, votre téléphone si vous le donnez, et votre message. Ces données servent à traiter votre demande.</p>
        <p>L’assistant traite les questions que vous écrivez pour y répondre. Le site ne les enregistre pas. Si le service d’intelligence artificielle est activé, elles sont transmises à son fournisseur. N’y écrivez pas d’informations confidentielles sur un dossier.</p>
        <p>Les vidéos ne contactent YouTube pour la lecture qu’après votre clic ; leurs vignettes viennent de ses serveurs.</p>
        <p>Durée de conservation : <Trou>durée par type de demande</Trou></p>
        <p>En Côte d’Ivoire, la loi n° 2013-450 du 19 juin 2013 protège vos données et l’ARTCI en est l’autorité de contrôle. Vous pouvez demander l’accès, la rectification ou l’effacement à {CONTACT.email}. Déclaration ou autorisation ARTCI : <Trou>numéro</Trou></p>
        <H>Cookies</H><p>Ce site ne dépose pas de cookie publicitaire ni de mesure d’audience.</p>
      </div></article>
  );
}
