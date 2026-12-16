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
  { cle: 'accueil', href: '/' },
  { cle: 'souscription', href: '/souscription' },
  { cle: 'assistance', href: '/assistance-technique' },
  { cle: 'apropos', href: '/a-propos' },
  { cle: 'finances', href: '/finances' },
  { cle: 'engagements', href: '/engagements' },
  { cle: 'actualites', href: '/actualites' },
] as const;

export type NomIcone = 'fleche' | 'avance' | 'plus' | 'maison' | 'bouclier' | 'globe' | 'barres' | 'bulle' | 'tel' | 'casque' | 'feu' | 'grue' | 'bateau' | 'balance' | 'coeur' | 'alerte' | 'calcul' | 'ecole' | 'journal' | 'croix' | 'coche' | 'cookie' | 'photo';

export type Photo = 'port' | 'navire' | 'entrepot' | 'chantier' | 'boulevard' | 'rideaux' | 'foyer' | 'visite' | 'formation' | 'cacao' | 'immeuble' | 'conseil' | 'drone' | 'bouee';

// Montants publiés sur les pages les plus récentes du site, en milliards de FCFA. À confirmer avant toute mise en ligne.
export const BRANCHES = [
  { slug: 'incendie', icone: 'feu', montant: 10, photo: 'entrepot' },
  { slug: 'risques-techniques', icone: 'grue', montant: 10, photo: 'chantier' },
  { slug: 'responsabilite-civile', icone: 'balance', montant: 2, photo: 'boulevard' },
  { slug: 'transport', icone: 'bateau', montant: 1.5, photo: 'navire' },
  { slug: 'violence-politique', icone: 'alerte', montant: 1.5, photo: 'rideaux' },
  { slug: 'vie-et-caution', icone: 'coeur', montant: 1.05, photo: 'foyer' },
] as const satisfies readonly { slug: string; icone: NomIcone; montant: number; photo: Photo }[];
export type SlugBranche = (typeof BRANCHES)[number]['slug'];

export const BUREAUX: { ville: string; role: 'siege' | 'regional' | 'representation'; adresse: string; responsable: string; lon: number; lat: number }[] = [
  { ville: 'Abidjan', role: 'siege', adresse: 'Immeuble AVENI-RE, Cocody II Plateaux 7ème Tranche, rue C23, îlot 263. 01 BP 2865 Abidjan 01', responsable: '', lon: -4.0, lat: 5.35 },
  { ville: 'Dakar', role: 'regional', adresse: 'Avenue Bourguiba, immeuble 2118, 4e étage', responsable: 'Anna Ndiaye', lon: -17.45, lat: 14.7 },
  { ville: 'Douala', role: 'regional', adresse: 'Immeuble SCI La Perle, 4e étage, porte 4B, rue Ivy, Bonanjo', responsable: 'FE Ebene', lon: 9.7, lat: 4.05 },
  { ville: 'Tunis', role: 'representation', adresse: 'Immeuble Hayett, angle rue du Lac Turkana et rue du Lac Loch Ness, Les Berges du Lac', responsable: 'Arbi Ben Jemia', lon: 10.18, lat: 36.8 },
];

// Publiés sur la page « Siège » du site actuel.
export const INTERLOCUTEURS = [
  { domaine: 'francophone', nom: 'Vincent Ouehi', email: 'vouehi@aveni-re.com' },
  { domaine: 'anglophone', nom: 'Tajudeen Salami', email: 'tsalami@aveni-re.com' },
  { domaine: 'vie', nom: 'Latifatou Abdourahmane Saley', email: 'asaley@aveni-re.com' },
] as const;

// Hawa Aw : nomination du 3 décembre 2026 (Financial Afrik).
export const DIRECTION = [
  { nom: 'Hawa Aw', role: 'dg' },
  { nom: 'Cheikh Diop', role: 'acceptations' },
  { nom: 'Moussa Mbaye', role: 'retrocession' },
  { nom: 'Rufine K. Gnongre', role: 'finances' },
  { nom: 'Charlemagne N’Guessan', role: 'si' },
  { nom: 'Baro Abdou Ngaraki', role: 'rh' },
  { nom: 'Yakhoub Negri', role: 'administration' },
] as const;

export const CONSEIL = {
  president: 'Seybatou Aw',
  comites: [
    { cle: 'audit', president: 'Moussa Diaw', membres: ['Amadou Thiam', 'Thomas Zongo'] },
    { cle: 'strategie', president: 'Felix Issembe Mabewde', membres: ['Abdellatif Mouad', 'Moustapha Niasse'] },
  ],
} as const;

// Fiche de notation Bloomfield (novembre 2025 à octobre 2026), en millions de FCFA.
export const COMPTES = [
  { cle: 'bilan', a2023: 53672, a2024: 61298 },
  { cle: 'primes', a2023: 19079, a2024: 19767 },
  { cle: 'capitaux', a2023: 13547, a2024: 17145 },
  { cle: 'exploitation', a2023: 2195, a2024: 2969 },
  { cle: 'net', a2023: 1999, a2024: 1576 },
] as const;

export const CAPITAL = [
  { cle: 'assureurs', part: 60, couleur: 'var(--color-bleu)' },
  { cle: 'investisseurs', part: 17, couleur: 'var(--color-cobalt)' },
  { cle: 'reassureurs', part: 15, couleur: 'var(--color-ciel)' },
  { cle: 'particuliers', part: 8, couleur: 'var(--color-gris)' },
] as const;

// Les sept documents téléchargeables d'aveni-re.com, aux mêmes adresses (/documents/...). Fichiers : public/pdf/<slug>.pdf.
// Pour en ajouter un : le PDF, une ligne ici, son titre dans src/i18n (documents.liste). Les images de pages sont facultatives (voir le README).
export const DOCUMENTS = [
  { slug: 'depliant-fr', genre: 'presentation', langue: 'fr', pages: 6, couverture: 1 },
  { slug: 'depliant-en', genre: 'presentation', langue: 'en', pages: 6, couverture: 1 },
  { slug: 'notation', genre: 'notation', langue: 'fr', pages: 1, couverture: 1 },
  { slug: 'rapport-esg-2024', genre: 'rse', langue: 'fr', pages: 18, couverture: 1 },
  { slug: 'etats-financiers-2023', genre: 'comptes', langue: 'fr', pages: 6, couverture: 2 },
  { slug: 'etats-financiers-2022', genre: 'comptes', langue: 'fr', pages: 13, couverture: 2 },
  { slug: 'etats-financiers-2021', genre: 'comptes', langue: 'fr', pages: 6, couverture: 2 },
] as const;
export type Document = (typeof DOCUMENTS)[number];

export const NOTATION = { court: 'A2', long: 'A-' };

export const VIDEOS = ['TLQbVgi0NhA', 'GmDm09wdn5Y', 'xhjE4OV6ZTY', 'N2tzofSYX00', 'kp168wkxw70'] as const;
