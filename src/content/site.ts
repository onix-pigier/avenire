// Tout le contenu du site est ici. Source : aveni-re.com, relevé le 16 décembre 2026, sauf mention contraire.

export const EN_LIGNE = process.env.NEXT_PUBLIC_EN_LIGNE === '1';
export const URL_SITE = process.env.NEXT_PUBLIC_URL ?? 'http://localhost:3000';

export const CONTACT = { tel: '+225 27 22 22 92 55', telLien: 'tel:+2252722229255', email: 'infos@aveni-re.com' };

export const RESEAUX = [
  { nom: 'LinkedIn', href: 'https://ci.linkedin.com/company/aveni-re-r%C3%A9assurance' },
  { nom: 'Facebook', href: 'https://www.facebook.com/AVENI.RE04/' },
  { nom: 'YouTube', href: 'https://www.youtube.com/channel/UCU1DFnQq-5ohi4OJq8Zv3aw' },
];

export const MENU = [
  { nom: 'Souscription', href: '/souscription' },
  { nom: 'Assistance', href: '/assistance-technique' },
  { nom: 'Groupe', href: '/groupe' },
  { nom: 'Finances', href: '/finances' },
  { nom: 'Engagements', href: '/engagements' },
  { nom: 'Actualités', href: '/actualites' },
];

export type NomIcone = 'fleche' | 'avance' | 'plus' | 'maison' | 'bouclier' | 'globe' | 'barres' | 'bulle' | 'tel' | 'casque' | 'feu' | 'grue' | 'bateau' | 'balance' | 'coeur' | 'alerte' | 'calcul' | 'ecole' | 'journal';

// Montants publiés sur les pages les plus récentes du site. À confirmer avant toute mise en ligne.
export const BRANCHES = [
  { slug: 'incendie', nom: 'Incendie', icone: 'feu', montant: 10, resume: 'Du sinistre électrique en atelier à la catastrophe naturelle.',
    garanties: ['Incendie, explosion, chute de foudre', 'Dégâts des eaux, bris de glace, catastrophes naturelles', 'Émeutes, vandalisme, événements climatiques'] },
  { slug: 'risques-techniques', nom: 'Risques techniques', icone: 'grue', montant: 10, resume: 'Les chantiers, les montages et les machines, de l’ouverture à l’exploitation.',
    garanties: ['Tous risques chantier (TRC)', 'Tous risques montage (TRM)', 'Responsabilité civile décennale', 'Bris de machine'] },
  { slug: 'responsabilite-civile', nom: 'Responsabilité civile', icone: 'balance', montant: 2, resume: 'Une capacité pour les engagements envers les tiers.',
    garanties: ['Acceptée en facultative', 'Acceptée en traité, avec la branche automobile'] },
  { slug: 'transport', nom: 'Transport', icone: 'bateau', montant: 1.5, resume: 'Les navires, les aéronefs et ce qu’ils transportent.',
    garanties: ['Corps de navires et d’aéronefs', 'Marchandises transportées par mer, air et terre', 'Responsabilité des auxiliaires de transport'] },
  { slug: 'violence-politique', nom: 'Violence politique', icone: 'alerte', montant: 1.5, resume: 'Terrorisme, sabotage, émeutes, et leurs conséquences.',
    garanties: ['Terrorisme et sabotage', 'Émeutes, mouvements populaires, révolution, insurrection', 'Matériels roulants et perte de revenu', 'Pillage consécutif à un événement couvert'] },
  { slug: 'vie-et-caution', nom: 'Vie et caution', icone: 'coeur', montant: 1.05, resume: 'La protection des personnes et la garantie des marchés.',
    garanties: ['Cautions de soumission, d’avance de démarrage et de bonne exécution', 'Cautions de retenue de garantie', 'Assurance décès, épargne et retraite', 'Produits mixtes : vie entière, temporaire'] },
] as const satisfies readonly { slug: string; nom: string; icone: NomIcone; montant: number; resume: string; garanties: readonly string[] }[];

export const enFr = (n: number) => n.toLocaleString('fr-FR');
export const unite = (n: number) => (n >= 2 ? 'milliards' : 'milliard');

export const FORMATIONS = [
  ['Webinaire', 'Sûreté des transports et logistique', 'Mohamed Ndiaye', 'Mauritanie, Guinée'],
  ['Séminaire', 'Les fondamentaux de la réassurance', 'François Ebene', 'Congo RDC'],
  ['Atelier', 'Méthodologie d’analyse des risques', 'Cheikh Diop', 'Burkina Faso'],
  ['Séminaire', 'Risques techniques et ingénierie', 'Cheikh Diop', 'Guinée Conakry'],
  ['Webinaire', 'Takaful : opportunités et marchés de niche', 'Apex, Bilal Laving', 'Afrique de l’Ouest'],
  ['Atelier', 'Assurance incendie et risques divers', 'Marcel Kouame', 'Côte d’Ivoire'],
  ['Séminaire', 'Terrorisme et risques politiques', 'El Hadj Seybatou Aw', 'Afrique centrale, CIMA'],
  ['Webinaire', 'Marine cargo : évaluation des risques', 'Apex, Hani Al Kurdi', 'Marchés anglophones'],
  ['Atelier', 'Comptabilité de la réassurance', 'Moussa Mbaye', 'Côte d’Ivoire'],
  ['Séminaire', 'Gestion analytique des risques IARD', 'Marcel Kouame', 'Réseau Globus'],
  ['Séminaire', 'Sinistres et risques techniques', 'C. Diop, M. Dosso', 'Bénin'],
  ['Atelier', 'La réassurance et les traités', 'Anna Ndiaye', 'Mauritanie'],
  ['Séminaire', 'Tarification PE après incendie', 'El Hadj Seybatou Aw', 'CIMA'],
  ['Webinaire', 'Assurance takaful', 'Apex, Nada', 'Mauritanie'],
  ['Webinaire', 'Comptabilité réassurance II', 'A. Ndiaye, M. Mbaye', 'Mauritanie, Guinée'],
  ['Séminaire', 'Violence politique (PVT)', 'C. Diop, M. Kouame', 'Bénin'],
].map(([type, titre, animateur, lieu]) => ({ type, titre, animateur, lieu }));

export const BUREAUX = [
  { ville: 'Abidjan', role: 'Siège', adresse: 'Immeuble AVENI-RE, Cocody II Plateaux 7ème Tranche, rue C23, îlot 263. 01 BP 2865 Abidjan 01', responsable: '', lon: -4.0, lat: 5.35 },
  { ville: 'Dakar', role: 'Bureau régional', adresse: 'Avenue Bourguiba, immeuble 2118, 4e étage', responsable: 'Anna Ndiaye, directrice régionale, quinze ans de réassurance', lon: -17.45, lat: 14.7 },
  { ville: 'Douala', role: 'Bureau régional', adresse: 'Immeuble SCI La Perle, 4e étage, porte 4B, rue Ivy, Bonanjo', responsable: 'FE Ebene', lon: 9.7, lat: 4.05 },
  { ville: 'Tunis', role: 'Bureau de représentation', adresse: 'Immeuble Hayett, angle rue du Lac Turkana et rue du Lac Loch Ness, Les Berges du Lac', responsable: 'Arbi Ben Jemia, représentant régional', lon: 10.18, lat: 36.8 },
];

// Publiés sur la page « Siège » du site actuel.
export const INTERLOCUTEURS = [
  { domaine: 'Zone francophone', nom: 'Vincent Ouehi', email: 'vouehi@aveni-re.com' },
  { domaine: 'Zone anglophone', nom: 'Tajudeen Salami', email: 'tsalami@aveni-re.com' },
  { domaine: 'Vie et caution', nom: 'Latifatou Abdourahmane Saley', email: 'asaley@aveni-re.com' },
];

// Hawa Aw : nomination du 3 décembre 2026 (Financial Afrik).
export const DIRECTION = [
  { nom: 'Hawa Aw', role: 'Directrice générale' },
  { nom: 'Cheikh Diop', role: 'Acceptations' },
  { nom: 'Moussa Mbaye', role: 'Rétrocession' },
  { nom: 'Rufine K. Gnongre', role: 'Finances et comptabilité' },
  { nom: 'Charlemagne N’Guessan', role: 'Systèmes d’information' },
  { nom: 'Baro Abdou Ngaraki', role: 'RH et moyens généraux' },
  { nom: 'Yakhoub Negri', role: 'Administration et contentieux' },
];

export const CONSEIL = {
  president: 'Seybatou Aw',
  comites: [
    { nom: 'Audit et gestion des risques', president: 'Moussa Diaw', membres: ['Amadou Thiam', 'Thomas Zongo'] },
    { nom: 'Stratégie, rémunération et nomination', president: 'Felix Issembe Mabewde', membres: ['Abdellatif Mouad', 'Moustapha Niasse'] },
  ],
};

// Fiche de notation Bloomfield (novembre 2025 à octobre 2026), en millions de FCFA.
export const COMPTES = [
  { nom: 'Total bilan', a2023: 53672, a2024: 61298 },
  { nom: 'Primes émises brutes', a2023: 19079, a2024: 19767 },
  { nom: 'Capitaux propres', a2023: 13547, a2024: 17145 },
  { nom: 'Résultat d’exploitation', a2023: 2195, a2024: 2969 },
  { nom: 'Résultat net', a2023: 1999, a2024: 1576 },
];

export const CAPITAL = [
  { nom: 'Assureurs', part: 60, couleur: 'var(--color-bleu)' },
  { nom: 'Investisseurs', part: 17, couleur: 'var(--color-cobalt)' },
  { nom: 'Réassureurs', part: 15, couleur: 'var(--color-ciel)' },
  { nom: 'Particuliers', part: 8, couleur: 'var(--color-gris)' },
];

export const DOCUMENTS = [
  { slug: 'notation', nom: 'Fiche de notation Bloomfield', detail: 'Novembre 2025 à octobre 2026' },
  { slug: 'etats-financiers-2023', nom: 'États financiers 2023', detail: 'Comptes certifiés' },
  { slug: 'etats-financiers-2022', nom: 'États financiers 2022', detail: 'Comptes certifiés' },
  { slug: 'etats-financiers-2021', nom: 'États financiers 2021', detail: 'Comptes certifiés' },
  { slug: 'rapport-esg-2024', nom: 'Rapport ESG 2024', detail: 'Performance environnementale, sociale et de gouvernance' },
  { slug: 'depliant-fr', nom: 'Dépliant de présentation', detail: 'Français' },
  { slug: 'depliant-en', nom: 'Company brochure', detail: 'English' },
];

export const NOTATION = { court: 'A2', long: 'A-', perspective: 'stable', validite: 'Dernière fiche publiée, valable jusqu’au 31 octobre 2026.' };

export const FAQ_DRONES = [
  ['Pourquoi les drones se multiplient-ils en Afrique ?', 'Ils surveillent des sites miniers et agricoles, cartographient des zones difficiles d’accès, livrent des médicaments et servent la sécurité civile, pour un coût abordable.'],
  ['Quels sont les principaux risques ?', 'Les dommages causés aux tiers, la perte ou la destruction de l’appareil, le vol, la perte de contrôle et l’utilisation non conforme, par exemple dans un espace aérien restreint.'],
  ['Quelles garanties proposer ?', 'La responsabilité civile, l’assurance corps du drone et les marchandises transportées, avec des extensions selon l’usage : agriculture, BTP, médias, sécurité.'],
  ['Qui peut souscrire ?', 'Tout exploitant légal : entreprise, ONG, opérateur minier, structure agricole, société de livraison ou prestataire audiovisuel. L’assureur peut demander la licence du pilote, l’enregistrement de l’appareil et le programme de vol.'],
  ['Où en est la réglementation en Afrique ?', 'La plupart des pays construisent leur cadre : enregistrement, limites de vol, autorisations. Les règles varient, et être en conformité conditionne la validité de la couverture.'],
  ['Quelle est la place d’AVENI-RE sur ce marché ?', 'Une expertise technique pour concevoir les produits, une capacité de réassurance pour les assureurs locaux et un appui sur le volet réglementaire.'],
  ['Comment aidez-vous les assureurs ?', 'Conception du produit, rédaction des clauses techniques, partage des pratiques de souscription et formation des équipes techniques.'],
];

export const VIDEOS = [
  { id: 'TLQbVgi0NhA', titre: 'Interview du président : vision, parcours et ambitions' },
  { id: 'GmDm09wdn5Y', titre: 'La réassurance de proximité' },
  { id: 'xhjE4OV6ZTY', titre: 'Les Icônes du Bac 2026' },
  { id: 'N2tzofSYX00', titre: 'Séminaire incendie, première semaine' },
  { id: 'kp168wkxw70', titre: 'Séminaire incendie, jour 1' },
];
