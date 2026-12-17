import { date, type Langue } from '@/i18n/langue';
import type { Photo } from './site';

// Textes réécrits à partir des publications d'AVENI-RE. `image` : nom de fichier dans public/evenements.
type Texte = { titre: string; chapo: string; corps: string[] };
export type Article = { slug: string; date: string; periode?: { fr: string; en: string }; image?: string; alt?: { fr: string; en: string }; photo: Photo; source?: { nom: string; href: string }; fr: Texte; en: Texte };

export const ACTUALITES: Article[] = [
  { slug: 'hawa-aw-directrice-generale', date: '2026-12-03', photo: 'conseil',
    fr: { titre: 'Hawa Aw nommée directrice générale', chapo: 'Le conseil d’administration, réuni à Abidjan, lui confie la direction de la compagnie.',
    corps: ['Elle connaît la maison de l’intérieur : arrivée en août 2014 à la souscription Vie, elle a ensuite bâti puis dirigé le département Vie et caution.', 'Son parcours accompagne l’ouverture des bureaux du Sénégal et du Cameroun. Elle était jusqu’ici directrice générale adjointe.', 'Sa feuille de route est le plan stratégique 2025-2029, qui vise la poursuite de l’expansion sur le continent.'] },
    en: { titre: 'Hawa Aw appointed chief executive',
      chapo: 'Meeting in Abidjan, the board of directors has entrusted her with running the company.',
      corps: ['She knows the company from the inside: she joined Life underwriting in August 2014, then built and led the Life and bonds department.', 'Her career ran alongside the opening of the offices in Senegal and Cameroon. Until now she was deputy chief executive.', 'Her roadmap is the 2025-2029 strategic plan, which aims for further expansion across the continent.'] },
    source: { nom: 'Financial Afrik', href: 'https://www.financialafrik.com/2026/12/05/reassurance-hawa-aw-prend-les-commandes-daveni-re/' } },
  { slug: 'deux-prix-rh-awards', date: '2026-11-23', photo: 'immeuble', image: 'rh-awards.jpg', alt: { fr: 'Les lauréates des RH Awards, écharpe et bouquet, entourées de leurs collègues', en: 'The RH Awards winners with sashes and bouquets, surrounded by colleagues' },
    fr: { titre: 'Deux prix aux RH Awards 2026', chapo: 'La direction des ressources humaines est distinguée deux fois la même année.',
    corps: ['Adda Baro, directrice des ressources humaines et des moyens généraux, reçoit le prix RH du secteur Banque, Assurance, TIC et Services, ainsi que le prix Super RH.', 'Avec Rufine Gnongré, directrice financière et comptable, elle a aussi terminé le programme de management de développement de MDE Business School, à Abidjan.'] },
    en: { titre: 'Two prizes at the RH Awards 2026',
      chapo: 'The human resources department is honoured twice in the same year.',
      corps: ['Adda Baro, head of human resources and general services, receives the HR prize for the Banking, Insurance, ICT and Services sector, as well as the Super RH prize.', 'Together with Rufine Gnongré, head of finance and accounting, she also completed the management development programme at MDE Business School in Abidjan.'] } },
  { slug: 'seminaire-incendie-risques-entreprise', date: '2026-11-09', periode: { fr: '9 au 20 novembre 2026', en: '9 to 20 November 2026' }, photo: 'entrepot', image: 'seminaire-incendie.jpg', alt: { fr: 'Photo de groupe des participants au séminaire CIMA, en plein air à Abidjan', en: 'Group photo of the CIMA seminar participants, outdoors in Abidjan' },
    fr: { titre: 'Séminaire CIMA : l’incendie des risques d’entreprise', chapo: 'Deux semaines au siège d’Abidjan sur la prévention, la souscription et la tarification.',
    corps: ['La séance d’ouverture a réuni la Direction nationale des assurances, la FANAF, l’ASA-CI et le médiateur de l’assurance.', 'Plus de vingt directeurs généraux et régionaux de sociétés d’assurance, de réassurance et de courtage y ont participé.', 'Au programme : mieux prévenir l’incendie sur les sites industriels et commerciaux, et fiabiliser la souscription et le tarif de ces risques.'] },
    en: { titre: 'CIMA seminar: fire cover for business risks',
      chapo: 'Two weeks at the Abidjan head office on prevention, underwriting and pricing.',
      corps: ['The opening session brought together the national insurance directorate, FANAF, ASA-CI and the insurance ombudsman.', 'More than twenty chief executives and regional heads of insurance, reinsurance and brokerage firms took part.', 'On the programme: better fire prevention on industrial and commercial sites, and sounder underwriting and pricing of these risks.'] } },
  { slug: 'octobre-rose', date: '2026-11-05', photo: 'immeuble', image: 'octobre-rose.jpg', alt: { fr: 'Le personnel d’AVENI-RE en t-shirt rose, réuni pour Octobre Rose', en: 'AVENI-RE staff in pink T-shirts, gathered for Pink October' },
    fr: { titre: 'Mobilisés pour Octobre Rose', chapo: 'Une session de sensibilisation au cancer du sein pour tout le personnel.',
    corps: ['Présidée par Hawa Aw, la rencontre était animée par le professeur Acko Ubrich Venceslas, interniste et gériatre.', 'Les échanges ont porté sur la prévention, le dépistage précoce et les bons réflexes, pour que chacun puisse en parler autour de soi.'] },
    en: { titre: 'Standing together for Pink October',
      chapo: 'A breast cancer awareness session for all staff.',
      corps: ['Chaired by Hawa Aw, the meeting was led by Professor Acko Ubrich Venceslas, internist and geriatrician.', 'Discussions covered prevention, early screening and good habits, so that everyone can talk about it with those around them.'] } },
  { slug: 'ecole-oestrem-renovee', date: '2026-10-08', photo: 'formation',
    fr: { titre: 'Une école rénovée à la Riviera 3', chapo: 'L’école primaire publique K. Oestrem, à Cocody, retrouve des bâtiments remis à neuf.',
    corps: ['Les travaux ont été menés avec la Fondation BJKD, présidée par Olga Djadji, et remis officiellement en présence de l’équipe enseignante.', 'Les bâtiments sont rénovés et les espaces verts mis en valeur, pour un cadre plus sain et une sensibilisation des élèves à l’environnement.', 'L’action s’inscrit dans la stratégie ESG de la compagnie et dans l’objectif de développement durable n° 4, l’éducation de qualité.'] },
    en: { titre: 'A school renovated in Riviera 3',
      chapo: 'The K. Oestrem state primary school in Cocody has its buildings as good as new.',
      corps: ['The work was carried out with the BJKD Foundation, chaired by Olga Djadji, and officially handed over in the presence of the teaching staff.', 'The buildings have been renovated and the green spaces improved, for a healthier setting and to raise pupils’ awareness of the environment.', 'The project is part of the company’s ESG strategy and of Sustainable Development Goal 4, quality education.'] } },
];

/** Article dans la langue demandée, avec sa date écrite. */
export const enLangue = (a: Article, l: Langue) => ({ ...a, ...a[l], altTexte: a.alt?.[l], dateTexte: a.periode?.[l] ?? date(l, a.date) });
