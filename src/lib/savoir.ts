import { ACTUALITES } from '@/content/actualites';
import { BRANCHES, BUREAUX, CAPITAL, COMPTES, CONSEIL, CONTACT, DIRECTION, FAQ_DRONES, FORMATIONS, INTERLOCUTEURS, NOTATION, enFr, unite } from '@/content/site';

/** Base de l'assistant, tirée du contenu du site : modifier `content/` suffit à la mettre à jour. */
export type Fiche = { titre: string; mots: string; texte: string; href: string };

const SYNONYMES: Record<string, string> = {
  incendie: 'feu explosion foudre dommages biens', 'risques-techniques': 'chantier construction trc trm montage machine decennale batiment ingenierie',
  'responsabilite-civile': 'rc tiers automobile auto voiture', transport: 'marine maritime navire bateau cargo marchandises fret avion aviation facultes',
  'violence-politique': 'pvt terrorisme emeute sabotage guerre insurrection', 'vie-et-caution': 'deces epargne retraite cautionnement marche garantie',
};
const liste = (l: string[]) => l.join(', ');
const compte = (nom: string) => COMPTES.find(c => c.nom === nom)!;

export const FICHES: Fiche[] = [
  ...BRANCHES.map(b => ({ titre: b.nom, mots: `${b.slug} ${SYNONYMES[b.slug]} capacite montant garantie souscription couverture`, href: `/souscription/${b.slug}`,
    texte: `En ${b.nom.toLowerCase()}, la capacité publiée est de ${enFr(b.montant)} ${unite(b.montant)} de francs CFA. ${b.slug === 'responsabilite-civile' ? '' : `Garanties : ${liste([...b.garanties]).toLowerCase()}. `}La part accordée dépend de l’étude technique du risque.` })),
  { titre: 'Capacités', mots: 'capacite capacites montant branche branches souscription combien', href: '/souscription', texte: `Capacités publiées, en milliards de francs CFA : ${liste(BRANCHES.map(b => `${b.nom.toLowerCase()} ${enFr(b.montant)}`))}.` },
  { titre: 'Facultatives', mots: 'facultative facultatives fac placer placement soumettre risque affaire dossier', href: '/contact?objet=facultative', texte: 'Une facultative vous apporte une capacité au-delà de vos capacités automatiques, pour un risque précis. Envoyez la branche, le pays et les capitaux assurés depuis la page Contact.' },
  { titre: 'Traités', mots: 'traite traites programme aperiteur proportionnel', href: '/contact?objet=traite', texte: 'AVENI-RE participe depuis 2005 aux programmes de réassurance de plusieurs compagnies, et est apériteur de certains en zone CIMA. Branches : automobile et responsabilité civile, marine, non marine.' },
  { titre: 'Visites de risques', mots: 'visite visites ingenieur audit inspection prevention securite site', href: '/assistance-technique', texte: 'Sur demande de la cédante, un ingénieur audite la sécurité du site, évalue sa vulnérabilité et recommande des mesures correctives.' },
  { titre: 'Cotations', mots: 'cotation cotations tarif tarification prix avis technique', href: '/assistance-technique#cotation', texte: 'L’équipe technique analyse, structure et tarife les risques complexes : industriels, commerciaux et grands projets d’infrastructure.' },
  { titre: 'Formations', mots: 'formation formations seminaire webinaire atelier former apprendre', href: '/assistance-technique#formations', texte: `Webinaires, séminaires et ateliers, chez vous ou dans nos locaux. Par exemple : ${liste(FORMATIONS.slice(0, 4).map(f => f.titre.toLowerCase()))}. Des formations à la carte sont possibles.` },
  ...BUREAUX.map(b => ({ titre: `Bureau : ${b.ville}`, mots: `bureau adresse localisation ou trouver situe ${b.ville} ${b.ville === 'Abidjan' ? 'siege cocody cote ivoire' : b.ville === 'Dakar' ? 'senegal' : b.ville === 'Douala' ? 'cameroun' : 'tunisie'}`, href: '/contact', texte: `${b.ville}, ${b.role.toLowerCase()} : ${b.adresse}.${b.responsable ? ` ${b.responsable}.` : ''}` })),
  { titre: 'Contact', mots: 'contact contacter telephone appeler numero mail email joindre parler humain conseiller', href: '/contact', texte: `Par téléphone au ${CONTACT.tel}, par e-mail à ${CONTACT.email}, ou avec le formulaire de contact.` },
  { titre: 'Interlocuteurs', mots: 'interlocuteur francophone anglophone zone responsable commercial', href: '/contact', texte: INTERLOCUTEURS.map(i => `${i.domaine} : ${i.nom}, ${i.email}`).join('. ') + '.' },
  { titre: 'Notation', mots: 'notation note rating bloomfield solidite solvabilite', href: '/finances', texte: `Bloomfield note AVENI-RE ${NOTATION.long} à long terme et ${NOTATION.court} à court terme, perspective ${NOTATION.perspective}. ${NOTATION.validite}` },
  { titre: 'Résultats', mots: 'chiffre affaires primes resultat bilan finances financier comptes benefice etats', href: '/finances', texte: `En 2024 : ${enFr(compte('Primes émises brutes').a2024)} millions de francs CFA de primes émises, un résultat net de ${enFr(compte('Résultat net').a2024)} millions et un bilan de ${enFr(compte('Total bilan').a2024)} millions.` },
  { titre: 'Actionnariat', mots: 'actionnaire actionnaires actionnariat capital social proprietaire', href: '/finances', texte: `Le capital est de 17 549 710 000 francs CFA, entièrement libéré : ${liste(CAPITAL.map(c => `${c.part} % ${c.nom.toLowerCase()}`))}. Objectif : 22 milliards à l’horizon 2029.` },
  { titre: 'Direction', mots: `direction dirigeant directeur directrice dg pdg patron equipe ${liste(DIRECTION.map(d => d.nom))}`, href: '/groupe', texte: `${liste(DIRECTION.map(d => `${d.nom} (${d.role.toLowerCase()})`))}.` },
  { titre: 'Gouvernance', mots: 'gouvernance conseil administration comite president statuts charte', href: '/groupe/gouvernance', texte: `Le conseil d’administration est présidé par ${CONSEIL.president} et s’appuie sur deux comités : ${liste(CONSEIL.comites.map(c => c.nom.toLowerCase()))}.` },
  { titre: 'La compagnie', mots: 'aveni presentation entreprise compagnie creation fondee fondateur histoire cima zone afrique asie moyen orient pays', href: '/groupe', texte: 'AVENI-RE a été créée à Abidjan le 25 octobre 2004. C’est la première compagnie de réassurance à capitaux privés de la zone CIMA. Elle couvre l’Afrique, le Moyen-Orient et l’Asie.' },
  { titre: 'Engagements RSE', mots: 'rse esg environnement climat social femme ecole carbone engagement durable', href: '/engagements', texte: '30 % de femmes dans l’effectif avec un objectif de 50 % d’ici 2028, 30 % du portefeuille sous critères ESG visés pour 2027, et un programme à l’étude pour 500 000 petits planteurs.' },
  { titre: 'Assurer un drone', mots: 'assurer assurance couvrir drone drones uav', href: '/drones', texte: 'Oui, un drone s’assure : responsabilité civile, dommages à l’appareil et marchandises transportées. AVENI-RE aide les assureurs africains à créer ces produits.' },
  ...FAQ_DRONES.map(([q, r]) => ({ titre: q.replace('AVENI-RE', 'la compagnie'), mots: `drone drones uav`, href: '/drones', texte: r })),
  ...ACTUALITES.map(a => ({ titre: a.titre, mots: `neuf neuve recent actualite actualites nouvelle nouvelles ${a.titre}`, href: `/actualites/${a.slug}`, texte: `${a.dateTexte}. ${a.chapo}` })),
];

const VIDES = new Set('les des une est que qui pour dans avec sur vos nos votre notre quelle quel quelles quels sont comment puis peut vous nous avez etes elle aux par plus avoir faire veux voudrais bonjour bonsoir merci svp votres cette ces'.split(' '));
const jetons = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(/[^a-z0-9]+/).filter(m => (m.length > 2 || m === 'rc' || m === 'dg') && !VIDES.has(m)).map(m => m.length > 4 ? m.replace(/[sx]$/, '') : m);
const INDEX = FICHES.map(f => ({ f, titre: new Set(jetons(f.titre)), mots: new Set(jetons(f.mots)), texte: new Set(jetons(f.texte)) }));
// Un mot présent dans peu de fiches compte davantage.
const poids = (m: string) => 1 / Math.sqrt(1 + INDEX.filter(i => i.titre.has(m) || i.mots.has(m)).length);

export function chercher(question: string, max = 2): Fiche[] {
  const q = [...new Set(jetons(question))];
  const notes = INDEX.map(i => ({ f: i.f, n: q.reduce((s, m) => s + (i.titre.has(m) ? 5 : i.mots.has(m) ? 4 : i.texte.has(m) ? 1 : 0) * poids(m), 0) })).filter(x => x.n >= .9).sort((a, b) => b.n - a.n);
  return notes.filter(x => x.n >= notes[0].n * .6).slice(0, max).map(x => x.f);
}
