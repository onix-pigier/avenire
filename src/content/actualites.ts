// Textes réécrits à partir des publications d'AVENI-RE. `image` : nom de fichier dans public/media.
export type Article = { slug: string; date: string; dateTexte: string; titre: string; chapo: string; corps: string[]; image?: string; source?: { nom: string; href: string } };

export const ACTUALITES: Article[] = [
  { slug: 'hawa-aw-directrice-generale', date: '2026-12-03', dateTexte: '3 décembre 2026', titre: 'Hawa Aw nommée directrice générale',
    chapo: 'Le conseil d’administration, réuni à Abidjan, lui confie la direction de la compagnie.',
    corps: ['Elle connaît la maison de l’intérieur : arrivée en août 2014 à la souscription Vie, elle a ensuite bâti puis dirigé le département Vie et caution.', 'Son parcours accompagne l’ouverture des bureaux du Sénégal et du Cameroun. Elle était jusqu’ici directrice générale adjointe.', 'Sa feuille de route est le plan stratégique 2025-2029, qui vise la poursuite de l’expansion sur le continent.'],
    source: { nom: 'Financial Afrik', href: 'https://www.financialafrik.com/2026/12/05/reassurance-hawa-aw-prend-les-commandes-daveni-re/' } },
  { slug: 'deux-prix-rh-awards', date: '2026-11-23', dateTexte: '23 novembre 2026', titre: 'Deux prix aux RH Awards 2026', image: 'rh-awards.jpg',
    chapo: 'La direction des ressources humaines est distinguée deux fois la même année.',
    corps: ['Adda Baro, directrice des ressources humaines et des moyens généraux, reçoit le prix RH du secteur Banque, Assurance, TIC et Services, ainsi que le prix Super RH.', 'Avec Rufine Gnongré, directrice financière et comptable, elle a aussi terminé le programme de management de développement de MDE Business School, à Abidjan.'] },
  { slug: 'seminaire-incendie-risques-entreprise', date: '2026-11-09', dateTexte: '9 au 20 novembre 2026', titre: 'Séminaire CIMA : l’incendie des risques d’entreprise', image: 'seminaire-incendie.jpg',
    chapo: 'Deux semaines au siège d’Abidjan sur la prévention, la souscription et la tarification.',
    corps: ['La séance d’ouverture a réuni la Direction nationale des assurances, la FANAF, l’ASA-CI et le médiateur de l’assurance.', 'Plus de vingt directeurs généraux et régionaux de sociétés d’assurance, de réassurance et de courtage y ont participé.', 'Au programme : mieux prévenir l’incendie sur les sites industriels et commerciaux, et fiabiliser la souscription et le tarif de ces risques.'] },
  { slug: 'octobre-rose', date: '2026-11-05', dateTexte: '5 novembre 2026', titre: 'Mobilisés pour Octobre Rose', image: 'octobre-rose.jpg',
    chapo: 'Une session de sensibilisation au cancer du sein pour tout le personnel.',
    corps: ['Présidée par Hawa Aw, la rencontre était animée par le professeur Acko Ubrich Venceslas, interniste et gériatre.', 'Les échanges ont porté sur la prévention, le dépistage précoce et les bons réflexes, pour que chacun puisse en parler autour de soi.'] },
  { slug: 'ecole-oestrem-renovee', date: '2026-10-08', dateTexte: '8 octobre 2026', titre: 'Une école rénovée à la Riviera 3',
    chapo: 'L’école primaire publique K. Oestrem, à Cocody, retrouve des bâtiments remis à neuf.',
    corps: ['Les travaux ont été menés avec la Fondation BJKD, présidée par Olga Djadji, et remis officiellement en présence de l’équipe enseignante.', 'Les bâtiments sont rénovés et les espaces verts mis en valeur, pour un cadre plus sain et une sensibilisation des élèves à l’environnement.', 'L’action s’inscrit dans la stratégie ESG de la compagnie et dans l’objectif de développement durable n° 4, l’éducation de qualité.'] },
];
