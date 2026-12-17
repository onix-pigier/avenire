// Tous les textes français. `en.ts` a la même forme : une clé oubliée y bloque la compilation.
// `commun` part dans le navigateur, le reste est lu par le serveur seulement.
export const fr = {
  commun: {
    menu: { accueil: 'Accueil', souscription: 'Souscription', assistance: 'Assistance', apropos: 'À propos', finances: 'Finances', engagements: 'Engagements', actualites: 'Actualités', drones: 'Assurer un drone', documents: 'Documents', contact: 'Contact' },
    nav: { principale: 'Navigation principale', mobile: 'Navigation mobile', autres: 'Autres pages', plus: 'Plus', accueil: 'AVENI-RE, accueil', soumettre: 'Soumettre un risque', soumettreCourt: 'Soumettre', langue: 'EN, read this page in English', contenu: 'Aller au contenu' },
    chargement: 'Chargement',
    lecteur: { absente: 'Cette page n’a pas pu se charger.', ouvrir: 'Ouvrir le PDF' },
    // Description des photos, lue par les lecteurs d'écran.
    photos: { bouee: 'Bouée de signalisation allumée sur une mer calme, au crépuscule', boulevard: 'Boulevard et tours d’un quartier d’affaires au bord de la lagune, de nuit', cacao: 'Cabosses de cacao mûres sur le tronc d’un cacaoyer', chantier: 'Deux ingénieurs en gilet de sécurité devant le chantier d’un pont à haubans', conseil: 'Salle du conseil vide, avec vue sur la lagune au crépuscule', drone: 'Drone d’inspection en vol au-dessus de terres agricoles', entrepot: 'Entrepôt équipé d’un robinet d’incendie armé et d’extincteurs', formation: 'Salle de formation prête à accueillir les participants', foyer: 'Salon d’une maison, lampe allumée à la tombée du jour', immeuble: 'Immeuble de bureaux vitré entouré de palmiers', navire: 'Porte-conteneurs en mer, vu du ciel', port: 'Porte-conteneurs à quai dans un terminal portuaire, la ville au fond', rideaux: 'Rideaux métalliques fermés dans une rue commerçante, au coucher du soleil', visite: 'Casque, gants et tablette posés dans une installation industrielle pendant une visite de risque' },
    capacite: { label: 'Capacité disponible', choisir: 'Choisir une branche', devise: 'FCFA', voir: 'Voir la capacité', garanties: 'Garanties', modes: 'Modes d’acceptation', detail: 'Détail de la branche' },
    formations: { filtrer: 'Filtrer les formations', toutes: 'Toutes', types: { webinaire: 'Webinaire', seminaire: 'Séminaire', atelier: 'Atelier' }, liste: 'Formations', avant: 'Formations précédentes', apres: 'Formations suivantes' },
    globe: { bureaux: 'Bureaux', cima: 'Zone CIMA', couverture: 'Zone de couverture', aide: 'Faites glisser pour tourner', image: 'Globe : zone CIMA en orange, pays couverts en bleu clair, bureaux d’Abidjan, Dakar, Douala et Tunis', roles: { siege: 'siège', regional: 'bureau régional', representation: 'bureau de représentation' } },
    video: { lire: 'Lire la vidéo', consentir: 'Cette vidéo est hébergée par YouTube, qui peut déposer des cookies.', accepter: 'Accepter et lire', chargement: 'Chargement de la vidéo', horsLigne: 'Vous êtes hors connexion : la vidéo ne peut pas être lue pour l’instant.' },
    assistant: {
      ouvrir: 'Ouvrir l’assistant', fermer: 'Fermer l’assistant', nom: 'Assistant AVENI-RE', note: 'Réponses automatiques, à confirmer avec l’équipe',
      bonjour: 'Bonjour, je suis l’assistant automatique d’AVENI-RE. Que cherchez-vous ?', question: 'Votre question', envoyer: 'Envoyer', ecrit: 'L’assistant écrit', suggestions: 'Questions fréquentes',
      echec: 'La connexion a échoué. Réessayez, ou écrivez-nous.',
    },
    formulaire: {
      titre: 'Votre demande', objet: 'Vous souhaitez', objets: { facultative: 'Placer une facultative', traite: 'Parler d’un traité', visite: 'Une visite de risque', formation: 'Une formation', documents: 'Les statuts et chartes' },
      branche: 'Branche', aPreciser: 'À préciser', nom: 'Nom et prénom', societe: 'Compagnie ou cabinet', email: 'E-mail professionnel', tel: 'Téléphone', facultatif: 'facultatif', pays: 'Pays',
      message: 'Votre message', messageRisque: 'Le risque', aideRisque: 'Nature du risque, capitaux assurés, échéance.', aide: 'Quelques lignes suffisent.',
      requis: 'Ce champ est nécessaire.', emailInvalide: 'Cette adresse e-mail semble incomplète.',
      donnees: 'Vos données servent à répondre à cette demande.', savoir: 'En savoir plus', envoyer: 'Envoyer la demande', envoi: 'Envoi en cours', autre: 'Faire une autre demande', envoye: 'Demande envoyée',
      connexion: 'Connexion impossible. Rien n’est parti, votre saisie est conservée.', delai: 'Le serveur met trop de temps à répondre. Votre saisie est conservée.', reessayer: 'Réessayer',
    },
    // Écrit dans l'autre langue : ce message s'adresse à ceux qui ne lisent pas celle-ci.
    proposition: { texte: 'This page is also available in English', changer: 'Read in English', rester: 'Stay in French' },
    cookies: {
      titre: 'Vos choix sur les cookies', texte: 'Ce site fonctionne sans cookie publicitaire ni mesure d’audience. Seules les vidéos YouTube demandent votre accord.',
      accepter: 'Tout accepter', refuser: 'Tout refuser', choisir: 'Choisir', enregistrer: 'Enregistrer mes choix', gerer: 'Gérer les cookies', page: 'Politique de cookies',
      necessaires: 'Nécessaires', necessairesTexte: 'Retiennent votre choix sur cette fenêtre et votre langue. Toujours actifs.', videos: 'Vidéos YouTube', videosTexte: 'Permettent de lire les vidéos de la compagnie dans le site.', toujours: 'Toujours actifs',
    },
    etats: {
      retour: 'Revenir à l’accueil', reessayer: 'Réessayer', contact: 'Nous contacter',
      introuvable: { titre: 'Cette page n’existe pas', texte: 'L’adresse a changé, ou elle est mal écrite. Voici les pages les plus demandées.' },
      supprimee: { titre: 'Cette page a été retirée', texte: 'Elle faisait partie de l’ancien site et n’a pas été reprise.' },
      erreur: { titre: 'Cette page n’a pas pu s’afficher', texte: 'L’incident vient de notre côté. Réessayez, ou joignez-nous par téléphone si c’est urgent.' },
      maintenance: { titre: 'Le site est en maintenance', texte: 'Il revient dans un moment. Pour un risque à placer sans attendre, appelez-nous ou écrivez-nous.' },
      code: 'Code',
    },
  },

  meta: { titre: 'AVENI-RE, le réassureur de proximité', description: 'AVENI-RE réassure les compagnies d’assurance en facultative et en traité. Première compagnie de réassurance à capitaux privés de la zone CIMA, à Abidjan.' },

  branches: {
    incendie: { nom: 'Incendie', resume: 'Du sinistre électrique en atelier à la catastrophe naturelle.', garanties: ['Incendie, explosion, chute de foudre', 'Dégâts des eaux, bris de glace, catastrophes naturelles', 'Émeutes, vandalisme, événements climatiques'] },
    'risques-techniques': { nom: 'Risques techniques', resume: 'Les chantiers, les montages et les machines, de l’ouverture à l’exploitation.', garanties: ['Tous risques chantier (TRC)', 'Tous risques montage (TRM)', 'Responsabilité civile décennale', 'Bris de machine'] },
    'responsabilite-civile': { nom: 'Responsabilité civile', resume: 'Une capacité pour les engagements envers les tiers.', garanties: ['Acceptée en facultative', 'Acceptée en traité, avec la branche automobile'] },
    transport: { nom: 'Transport', resume: 'Les navires, les aéronefs et ce qu’ils transportent.', garanties: ['Corps de navires et d’aéronefs', 'Marchandises transportées par mer, air et terre', 'Responsabilité des auxiliaires de transport'] },
    'violence-politique': { nom: 'Violence politique', resume: 'Terrorisme, sabotage, émeutes, et leurs conséquences.', garanties: ['Terrorisme et sabotage', 'Émeutes, mouvements populaires, révolution, insurrection', 'Matériels roulants et perte de revenu', 'Pillage consécutif à un événement couvert'] },
    'vie-et-caution': { nom: 'Vie et caution', resume: 'La protection des personnes et la garantie des marchés.', garanties: ['Cautions de soumission, d’avance de démarrage et de bonne exécution', 'Cautions de retenue de garantie', 'Assurance décès, épargne et retraite', 'Produits mixtes : vie entière, temporaire'] },
  },

  // type, titre, animateur, lieu
  formations: [
    ['webinaire', 'Sûreté des transports et logistique', 'Mohamed Ndiaye', 'Mauritanie, Guinée'],
    ['seminaire', 'Les fondamentaux de la réassurance', 'François Ebene', 'Congo RDC'],
    ['atelier', 'Méthodologie d’analyse des risques', 'Cheikh Diop', 'Burkina Faso'],
    ['seminaire', 'Risques techniques et ingénierie', 'Cheikh Diop', 'Guinée Conakry'],
    ['webinaire', 'Takaful : opportunités et marchés de niche', 'Apex, Bilal Laving', 'Afrique de l’Ouest'],
    ['atelier', 'Assurance incendie et risques divers', 'Marcel Kouame', 'Côte d’Ivoire'],
    ['seminaire', 'Terrorisme et risques politiques', 'El Hadj Seybatou Aw', 'Afrique centrale, CIMA'],
    ['webinaire', 'Marine cargo : évaluation des risques', 'Apex, Hani Al Kurdi', 'Marchés anglophones'],
    ['atelier', 'Comptabilité de la réassurance', 'Moussa Mbaye', 'Côte d’Ivoire'],
    ['seminaire', 'Gestion analytique des risques IARD', 'Marcel Kouame', 'Réseau Globus'],
    ['seminaire', 'Sinistres et risques techniques', 'C. Diop, M. Dosso', 'Bénin'],
    ['atelier', 'La réassurance et les traités', 'Anna Ndiaye', 'Mauritanie'],
    ['seminaire', 'Tarification PE après incendie', 'El Hadj Seybatou Aw', 'CIMA'],
    ['webinaire', 'Assurance takaful', 'Apex, Nada', 'Mauritanie'],
    ['webinaire', 'Comptabilité réassurance II', 'A. Ndiaye, M. Mbaye', 'Mauritanie, Guinée'],
    ['seminaire', 'Violence politique (PVT)', 'C. Diop, M. Kouame', 'Bénin'],
  ],

  accueil: {
    titre: ['Le réassureur', 'de proximité'],
    role: 'AVENI-RE réassure les compagnies d’assurance. Nous prenons en charge une partie de leurs risques, en facultative ou en traité.',
    capacites: 'Voir nos capacités',
    metier: 'Nous portons une part de vos risques', metierTexte: 'Des capacités en plus des vôtres, et des ingénieurs qui vont sur le terrain.',
    demande: { titre: 'Un risque à placer ? Trois informations suffisent', texte: 'La branche, le pays, les capitaux assurés.', ecran: 'Votre facultative', champs: [['Branche', 'Risques techniques'], ['Pays', 'Côte d’Ivoire'], ['Capitaux assurés', 'À préciser']], envoyer: 'Envoyer', suite: 'Remplir la demande' },
    facultatives: { titre: 'Facultatives', texte: 'Des capacités additionnelles au-delà de vos capacités automatiques, dans toutes les branches.', suite: 'Découvrir les facultatives' },
    traites: { titre: 'Traités', texte: 'Présents depuis 2005 sur les programmes de plusieurs compagnies, parfois comme apériteur en zone CIMA.', suite: 'Découvrir les traités', carte: ['En zone CIMA', 'Apériteur'] },
    visites: { titre: 'Des ingénieurs sur votre site', texte: 'Ils auditent la sécurité, évaluent la vulnérabilité des installations et recommandent les mesures correctives.', bouton: 'Découvrir l’assistance', carte: 'Sur simple demande' },
    branches: 'Nos capacités, branche par branche', branchesTexte: 'Montants disponibles en francs CFA. La part accordée dépend de l’étude technique du risque.',
    apropos: { titre: 'Première compagnie de réassurance à capitaux privés de la zone CIMA', texte: 'Née à Abidjan en 2004, AVENI-RE est portée par des compagnies d’assurance et de réassurance de renommée internationale. Son conseil réunit des professionnels du métier, sa direction connaît parfaitement les marchés.', bouton: 'Découvrir la compagnie', finances: 'Voir les comptes', faits: [['2004', 'Création à Abidjan'], ['17,55 Md', 'FCFA de capital libéré'], ['A-', 'Note Bloomfield à long terme, 2025\u2060-\u20602026'], ['100+', 'Partenaires dans le monde'], ['4', 'Bureaux en Afrique']] },
    formations: 'Nos formations', formationsTexte: 'Webinaires, séminaires et ateliers animés par nos équipes et nos partenaires.', formationsBouton: 'Demander une formation',
    globe: 'Quatre bureaux au plus près des marchés', globeTexte: 'AVENI-RE couvre l’ensemble de l’Afrique, le Moyen-Orient et l’Asie.',
    engagement: { titre: '500 000 petits planteurs à protéger', texte: 'Un programme est à l’étude pour les couvrir face aux risques climatiques. Il prolonge la politique RSE de la compagnie.', bouton: 'Voir nos engagements' },
    actus: 'Actualités', actusBouton: 'Toutes les actualités',
  },

  souscription: {
    seo: 'Souscription en facultative et en traité', description: 'Capacités d’AVENI-RE par branche, en facultative et en traité : incendie, risques techniques, responsabilité civile, transport, violence politique, vie et caution.',
    titre: 'Souscription en facultative et en traité', intro: 'La capacité qui vous manque, risque par risque ou sur l’ensemble d’un programme.', voir: 'Voir les capacités',
    facultatives: 'Des capacités au-delà de vos capacités automatiques. Nous acceptons dans toutes les branches, selon les capacités disponibles dans nos zones de couverture.', placer: 'Placer une facultative',
    traites: 'Présents depuis 2005 sur les programmes de plusieurs compagnies, parfois comme apériteur en zone CIMA. Branches : automobile et responsabilité civile, marine, non marine.', parler: 'Parler d’un traité',
    capacites: 'Nos capacités', toutes: 'Toutes les branches', garanties: 'Garanties réassurées', autres: 'Les autres branches', part: 'La part accordée dépend de l’étude technique du risque.', formations: 'Voir les formations', liees: 'Pour aller plus loin',
  },

  assistance: {
    seo: 'Assistance technique aux cédantes', description: 'Visites de risques, cotations, encadrement technique et formations pour les compagnies d’assurance, par les ingénieurs et réassureurs d’AVENI-RE.',
    titre: 'Assistance technique aux cédantes', intro: 'Ingénieurs, réassureurs et financiers vous accompagnent : visites de risques, cotations, encadrement et formation.', visite: 'Demander une visite', voir: 'Voir les formations',
    visites: 'La visite de risque', visitesTexte: 'Sur simple demande de la cédante, pour les risques industriels.',
    etapes: [['Auditer', 'La conformité et la qualité des systèmes de sécurité, sur site.'], ['Évaluer', 'La vulnérabilité des installations, pour mieux apprécier le risque.'], ['Optimiser', 'Les mesures correctives qui réduisent la probabilité de sinistre.']],
    appui: 'Cotation, encadrement et formation',
    cotation: ['Cotation des risques complexes', 'Analyse, structuration et tarif pour les risques industriels, commerciaux et les grands projets d’infrastructure, dans le respect du cadre réglementaire.', 'Demander une cotation'],
    encadrement: ['Encadrement technique', 'Aide à la mise en place de programmes de réassurance et de produits nouveaux, et à la confection des comptes de réassurance.'],
    seminaires: ['Séminaires', 'Locaux ou internationaux, ils réunissent les cadres de plusieurs marchés : assurance maritime, risques techniques, incendie, responsabilité civile, comptabilité de la réassurance.'],
    carte: ['Formations à la carte', 'Conçues à la demande de la cédante, dans ses locaux ou dans les nôtres.', 'Demander une formation'],
  },

  apropos: {
    seo: 'À propos d’AVENI-RE', description: 'Créée à Abidjan le 25 octobre 2004, AVENI-RE est la première compagnie de réassurance à capitaux privés de la zone CIMA. Histoire, direction et bureaux.',
    titre: 'À propos d’AVENI-RE', intro: 'Créée à Abidjan le 25 octobre 2004, première compagnie de réassurance à capitaux privés de la zone CIMA.', fondateur: 'Le mot du fondateur', depliant: 'Lire le dépliant', gouvernance: 'Conseil et gouvernance',
    parcours: 'Vingt ans de réassurance', etapes: [['2004', 'Création de la compagnie à Abidjan, le 25 octobre.'], ['2005', 'Premières participations aux traités de plusieurs compagnies.'], ['2024', '61,3 milliards de FCFA de bilan et premier bilan carbone.'], ['2026', 'Hawa Aw prend la direction générale, le 3 décembre.'], ['2029', 'Horizon du plan stratégique : 22 milliards de FCFA de capital.']],
    forces: 'Ce qui nous distingue', atouts: [['Un actionnariat diversifié', 'Des compagnies d’assurance et de réassurance de renommée internationale.'], ['Un conseil issu du métier', 'Des administrateurs professionnels de l’assurance et de la réassurance.'], ['Une direction pluridisciplinaire', 'Des dirigeants expérimentés, qui connaissent parfaitement les marchés.']],
    direction: 'La direction', roles: { dg: 'Directrice générale', acceptations: 'Acceptations', retrocession: 'Rétrocession', finances: 'Finances et comptabilité', si: 'Systèmes d’information', rh: 'RH et moyens généraux', administration: 'Administration et contentieux' },
  },
  gouvernance: {
    seo: 'Gouvernance', description: 'Assemblée générale, conseil d’administration, comités spécialisés et direction générale d’AVENI-RE.', titre: 'Gouvernance', intro: 'Trois organes et deux comités spécialisés, pour des rôles séparés et un pilotage transparent.', statuts: 'Demander les statuts',
    organes: [['Assemblée générale', 'Organe souverain, elle exerce les pouvoirs que lui réservent les statuts.'], ['Conseil d’administration', 'Il fixe la stratégie et supervise, avec des membres nommés sur critères.'], ['Direction générale', 'Elle gère la compagnie et met en œuvre les décisions du conseil.']],
    conseil: 'Le conseil d’administration', conseilTexte: 'Présidé par Seybatou Aw, il s’appuie sur deux comités.', comites: { audit: 'Audit et gestion des risques', strategie: 'Stratégie, rémunération et nomination' }, president: 'Président', membre: 'Membre',
  },
  fondateur: {
    seo: 'Le mot du fondateur', description: 'La vision de Seybatou Aw, fondateur d’AVENI-RE et président de son conseil d’administration.', titre: 'Le mot du fondateur', intro: 'Seybatou Aw a fondé la compagnie et préside son conseil d’administration.',
    citation: '« L’Afrique a les ressources humaines, la vision et le savoir-faire »', legende: 'Seybatou Aw, fondateur', suite: 'Voir la gouvernance',
    idees: [['Une ambition technique', 'Proposer des solutions robustes, adaptées aux marchés africains, avec la confiance et la rigueur comme méthode.'], ['Anticiper', 'Les risques se compliquent et se relient entre eux. Le choix de la compagnie est d’investir dans les compétences et la technologie.'], ['Tenir dans la durée', 'Le parcours a connu des obstacles. Les équipes, les partenaires et les investisseurs ont permis de les passer.']],
  },

  finances: {
    seo: 'Informations financières', description: 'Chiffres clés 2025, notation Bloomfield, actionnariat, états financiers certifiés et rapport ESG d’AVENI-RE.', titre: 'Informations financières', intro: '20,7 milliards de francs CFA de primes émises en 2025, et un résultat net de 2,5 milliards, en hausse de 58 %.', voir: 'Voir les documents',
    compare: '2025 comparé à 2024', comptes: { primes: 'Primes émises brutes', capitaux: 'Capitaux propres', net: 'Résultat net' }, unite: 'millions de FCFA',
    bilan: 'Fin 2024, dernier bilan publié : {bilan} millions de FCFA, et un résultat d’exploitation de {exploitation} millions.',
    primes: 'Primes 2025 par branche', primesTexte: 'Source : dépliant 2026. Parts arrondies.', parts: { biens: 'Dommages aux biens', techniques: 'Risques techniques', vie: 'Vie', auto: 'Automobile', rc: 'Responsabilité civile', transport: 'Transport', caution: 'Crédit et caution' },
    ratios: 'Ratios techniques', ratiosTexte: 'En %. Plus le ratio combiné est bas, plus l’activité est rentable.', ratio: { sinistres: 'Sinistres sur primes', frais: 'Frais de gestion', combine: 'Ratio combiné net' },
    notation: 'Notation Bloomfield', notationTexte: 'Perspective stable. Dernière fiche publiée : novembre 2025 à octobre 2026.', long: 'Long terme', court: 'Court terme',
    actionnariat: 'Actionnariat', actionnariatTexte: '17 549 710 000 FCFA de capital entièrement libéré. Objectif : 22 milliards à l’horizon 2029.', capital: { assureurs: 'Assureurs', investisseurs: 'Investisseurs', reassureurs: 'Réassureurs', particuliers: 'Particuliers' }, anneau: ['17,55', 'Md FCFA'],
    documents: 'Documents financiers', documentsTexte: 'À lire ici ou à télécharger en PDF.', tous: 'Toute la documentation',
  },

  documents: {
    seo: 'Documents à télécharger', description: 'Dépliants, fiche de notation Bloomfield, états financiers 2021 à 2023 et rapport ESG 2024 d’AVENI-RE, à lire en ligne ou à télécharger en PDF.', titre: 'Documents', intro: 'Dépliants, notation, comptes et rapport RSE, à lire ici ou à télécharger.',
    genres: { presentation: 'Présentation', notation: 'Notation', rse: 'RSE', comptes: 'Comptes' }, langues: { fr: 'en français', en: 'en anglais' }, page: 'page', pages: 'pages', mo: 'Mo', ko: 'Ko',
    lire: 'Lire', telecharger: 'Télécharger', telechargerPdf: 'Télécharger le PDF', pleinEcran: 'Ouvrir en plein écran', tous: 'Tous les documents', autres: 'Autres documents', suffixe: 'Document publié par AVENI-RE, réassureur à Abidjan, à lire en ligne ou à télécharger en PDF.',
    demande: ['Statuts et chartes de gouvernance', 'Ces documents sont envoyés sur demande.', 'Faire la demande'],
    absent: 'Ce document n’est pas disponible pour le moment', absentTexte: 'Demandez-le à notre équipe, elle vous l’enverra par e-mail.', demander: 'Demander le document',
    liste: { 'depliant-fr': ['Dépliant de présentation', 'Édition 2026, en français'], 'depliant-en': ['Dépliant de présentation, anglais', 'Édition 2026, en anglais'], notation: ['Fiche de notation Bloomfield', 'Valable de novembre 2025 à octobre 2026'], 'rapport-esg-2024': ['Rapport ESG 2024', 'Environnement, social et gouvernance'], 'etats-financiers-2023': ['États financiers 2023', 'Comptes annuels et attestation du commissaire aux comptes'], 'etats-financiers-2022': ['États financiers 2022', 'Comptes annuels et attestation du commissaire aux comptes'], 'etats-financiers-2021': ['États financiers 2021', 'Comptes annuels et attestation du commissaire aux comptes'] },
  },

  engagements: {
    seo: 'Politique RSE et engagements', description: 'Environnement, social et gouvernance : les engagements RSE d’AVENI-RE, leurs chiffres et leurs échéances.', titre: 'Politique RSE', intro: 'Environnement, social et gouvernance : des engagements suivis par des chiffres et des échéances.', rapport: 'Lire le rapport ESG 2024',
    environnement: 'Environnement', social: 'Social', ethique: 'Gouvernance et éthique',
    planteurs: ['500 000', 'Petits planteurs à protéger', 'Un programme à l’étude face aux risques climatiques.'], portefeuille: ['30 %', 'Du portefeuille sous critères ESG', 'L’objectif pour 2027.'], empreinte: ['Empreinte mesurée', 'Premier bilan carbone en 2024. Solaire photovoltaïque, flotte automobile renouvelée et moins de déplacements professionnels.'],
    femmes: ['30 %', 'De femmes dans l’effectif', 'Objectif : 50 % d’ici 2028.'], formations: ['28', 'Formations dispensées en 2024', ''], ecole: ['Une école rénovée à Cocody', 'L’école primaire publique K. Oestrem, remise en état avec la Fondation BJKD.', 'Lire l’article'],
    actions: [['Santé', 'Dons à l’orphelinat de Bingerville et à l’hôpital de Deido, à Douala.'], ['Éducation', 'Salles de classe aménagées à Apangakro et au lycée de Walaldé.'], ['Cadre de vie', 'Ramassage de déchets à Grand-Bassam et aide à la construction d’une mosquée à Dakar.']],
    conduite: ['100 %', 'Code de conduite adopté', 'Par l’ensemble des employés.'], corruption: ['95 %', 'Formés à l’anti-corruption', ''], risques: ['Un gestionnaire des risques dédié', 'Les risques climatiques et sociaux entrent dans l’évaluation interne des risques et de la solvabilité (ORSA).', 'Voir la gouvernance'],
  },

  actualites: { seo: 'Actualités', description: 'Nominations, séminaires, distinctions et actions sociales : les actualités d’AVENI-RE.', titre: 'Actualités', intro: 'La vie de la compagnie, ses séminaires et ses engagements.', videos: 'En vidéo', toutes: 'Toutes les actualités', ensuite: 'À lire ensuite', source: 'Source', titres: ['Interview du président : vision, parcours et ambitions', 'La réassurance de proximité', 'Les Icônes du Bac 2026', 'Séminaire incendie, première semaine', 'Séminaire incendie, jour 1'] },

  drones: {
    seo: 'Assurer un drone en Afrique', description: 'Risques, garanties, souscription et réglementation : ce qu’il faut savoir pour assurer un drone en Afrique.', titre: 'Peut-on assurer un drone ?', intro: 'Oui. Nous aidons les assureurs africains à créer des produits adaptés aux usages locaux.', parler: 'Parler d’un produit', questions: 'Vos questions', questionsTexte: 'Surveillance de sites, cartographie, livraison : les drones se multiplient, les polices suivent.',
    faq: [
      ['Pourquoi les drones se multiplient-ils en Afrique ?', 'Ils surveillent des sites miniers et agricoles, cartographient des zones difficiles d’accès, livrent des médicaments et servent la sécurité civile, pour un coût abordable.'],
      ['Quels sont les principaux risques ?', 'Les dommages causés aux tiers, la perte ou la destruction de l’appareil, le vol, la perte de contrôle et l’utilisation non conforme, par exemple dans un espace aérien restreint.'],
      ['Quelles garanties proposer ?', 'La responsabilité civile, l’assurance corps du drone et les marchandises transportées, avec des extensions selon l’usage : agriculture, BTP, médias, sécurité.'],
      ['Qui peut souscrire ?', 'Tout exploitant légal : entreprise, ONG, opérateur minier, structure agricole, société de livraison ou prestataire audiovisuel. L’assureur peut demander la licence du pilote, l’enregistrement de l’appareil et le programme de vol.'],
      ['Où en est la réglementation en Afrique ?', 'La plupart des pays construisent leur cadre : enregistrement, limites de vol, autorisations. Les règles varient, et être en conformité conditionne la validité de la couverture.'],
      ['Quelle est la place d’AVENI-RE sur ce marché ?', 'Une expertise technique pour concevoir les produits, une capacité de réassurance pour les assureurs locaux et un appui sur le volet réglementaire.'],
      ['Comment aidez-vous les assureurs ?', 'Conception du produit, rédaction des clauses techniques, partage des pratiques de souscription et formation des équipes techniques.'],
    ],
  },

  contact: {
    seo: 'Soumettre un risque et contact', description: 'Soumettre un risque en facultative ou en traité, demander une visite ou une formation, joindre les bureaux d’Abidjan, Dakar, Douala et Tunis.', titre: 'Parlons de votre risque', intro: 'L’équipe concernée vous répond par e-mail.',
    direct: 'Nous joindre directement', interlocuteurs: 'Vos interlocuteurs', domaines: { francophone: 'Zone francophone', anglophone: 'Zone anglophone', vie: 'Vie et caution' }, bureaux: 'Nos bureaux', itineraire: 'Itinéraire',
    roles: { siege: 'Siège', regional: 'Bureau régional', representation: 'Bureau de représentation' },
  },

  pied: { appel: 'Un risque à placer ?', appelTexte: 'Indiquez la branche, le pays et les capitaux assurés.', metier: 'Métier', compagnie: 'Compagnie', suivre: 'Suivre', gouvernance: 'Gouvernance', fondateur: 'Mot du fondateur', mentions: 'Mentions légales et données personnelles', maquette: 'Maquette réalisée par onix.dev', societe: 'Société anonyme, RCCM CI-ABJ-2004-B-6513' },

  api: {
    vite: 'Beaucoup de questions en peu de temps. Réessayez dans dix minutes.', incompris: 'Je n’ai pas compris ce message.', bonjour: 'Bonjour ! Posez-moi une question sur nos capacités, nos bureaux, nos formations ou nos comptes.', inconnu: 'Je n’ai pas cette information. Notre équipe vous répond au {tel} ou à {email}.',
    demandes: 'Trop de demandes en peu de temps. Réessayez dans dix minutes.', illisible: 'Requête illisible.', verifiez: 'Vérifiez le nom, la compagnie, l’e-mail, le pays et le message.', nonConfigure: 'L’envoi n’est pas encore configuré sur ce site. Rien n’est parti.', echec: 'L’envoi a échoué. Réessayez ou appelez-nous.', envoye: 'Nous revenons vers vous par e-mail.',
    idees: ['Quelle capacité en incendie ?', 'Comment placer une facultative ?', 'Où sont vos bureaux ?', 'Quelle est votre notation ?', 'Proposez-vous des formations ?'],
  },
};

export type Dico = typeof fr;
