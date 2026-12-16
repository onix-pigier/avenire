import { BUREAUX, CONTACT, RESEAUX, URL_SITE } from '@/content/site';
import { adresse, dico, type Langue } from '@/i18n';

const ID = `${URL_SITE}/#compagnie`;
export const compagnie = (l: Langue) => ({
  '@context': 'https://schema.org', '@graph': [
    { '@type': 'Corporation', '@id': ID, name: 'AVENI-RE', url: URL_SITE, logo: `${URL_SITE}/marque/logo.png`, description: dico(l).meta.description, foundingDate: '2004-10-25', telephone: CONTACT.tel, email: CONTACT.email, sameAs: RESEAUX.map(r => r.href), areaServed: ['Africa', 'Middle East', 'Asia'], knowsAbout: ['Reinsurance', 'Facultative reinsurance', 'Treaty reinsurance'],
      address: { '@type': 'PostalAddress', streetAddress: BUREAUX[0].adresse.split('. ')[0], postOfficeBoxNumber: '01 BP 2865', addressLocality: 'Abidjan', addressCountry: 'CI' },
      department: BUREAUX.slice(1).map((b, i) => ({ '@type': 'Organization', name: `AVENI-RE ${b.ville}`, address: { '@type': 'PostalAddress', streetAddress: b.adresse, addressLocality: b.ville, addressCountry: ['SN', 'CM', 'TN'][i] } })) },
    { '@type': 'WebSite', '@id': `${URL_SITE}/#site`, url: URL_SITE, name: 'AVENI-RE', inLanguage: ['fr', 'en'], publisher: { '@id': ID } },
  ],
});
export const ariane = (l: Langue, ...etapes: [string, string][]) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [[dico(l).commun.menu.accueil, '/'], ...etapes].map(([name, h], i) => ({ '@type': 'ListItem', position: i + 1, name, item: URL_SITE + adresse(l, h) })) });
export const editeur = { '@id': ID };
