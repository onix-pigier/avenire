import 'server-only';
import type { Suggestion } from '@/components/Assistant';
import { ACTUALITES, enLangue } from '@/content/actualites';
import { BUREAUX, CAPITAL, COMPTES, CONSEIL, CONTACT, DIRECTION, INTERLOCUTEURS, NOTATION } from '@/content/site';
import { branches, dico, nombre, type Langue } from '@/i18n';

/** Base de l'assistant, tirée des textes du site : modifier `content/` ou `i18n/` suffit à la mettre à jour. */
export type Fiche = { titre: string; mots: string; texte: string; href: string };

const SYNONYMES: Record<string, string> = {
  incendie: 'incendie fire feu explosion foudre dommages biens property blaze', 'risques-techniques': 'engineering chantier construction trc trm car ear montage machine decennale batiment ingenierie',
  'responsabilite-civile': 'rc liability tiers automobile auto voiture motor third party', transport: 'transport marine maritime navire bateau cargo marchandises fret avion aviation facultes ship hull freight',
  'violence-politique': 'pvt terrorisme terrorism emeute riot sabotage guerre war insurrection politique political', 'vie-et-caution': 'vie life caution bond surety deces epargne savings retraite pension cautionnement garantie',
};
const PAYS = { Abidjan: 'siege cocody cote ivoire ivory coast head', Dakar: 'senegal', Douala: 'cameroun cameroon', Tunis: 'tunisie tunisia' } as Record<string, string>;
const liste = (x: readonly string[]) => x.join(', ');
const bas = (s: string) => (/^\p{Lu}{2}/u.test(s) ? s : s[0].toLowerCase() + s.slice(1)); // « RH » reste en capitales

function construire(l: Langue): Fiche[] {
  const d = dico(l), c = d.commun, fr = l === 'fr', b = branches(l), n = (x: number) => nombre(l, x), compte = (k: string) => n(COMPTES.find(x => x.cle === k)!.a2024), roles = d.apropos.roles;
  const f = (titre: string, href: string, mots: string, texteFr: string, texteEn: string): Fiche => ({ titre, href, mots, texte: fr ? texteFr : texteEn });
  return [
    ...b.map(x => f(x.nom, `/souscription/${x.slug}`, `${SYNONYMES[x.slug]} capacite capacity montant garantie souscription couverture cover`,
      `En ${bas(x.nom)}, la capacité publiée est de ${x.montantTexte} ${x.unite} de francs CFA. ${x.slug === 'responsabilite-civile' ? '' : `Garanties : ${liste(x.garanties).toLowerCase()}. `}${d.souscription.part}`,
      `For ${bas(x.nom)}, the published capacity is ${x.montantTexte} billion CFA francs. ${x.slug === 'responsabilite-civile' ? '' : `Cover: ${liste(x.garanties).toLowerCase()}. `}${d.souscription.part}`)),
    f(d.souscription.capacites, '/souscription', 'capacite capacites capacity capacities montant branche branches line lines souscription underwriting combien much', `Capacités publiées, en milliards de francs CFA : ${liste(b.map(x => `${bas(x.nom)} ${x.montantTexte}`))}.`, `Published capacity, in billions of CFA francs: ${liste(b.map(x => `${bas(x.nom)} ${x.montantTexte}`))}.`),
    f(d.accueil.facultatives.titre, '/contact?objet=facultative', 'facultative facultatives fac placer place placement soumettre submit risque risk affaire dossier', 'Une facultative vous apporte une capacité au-delà de vos capacités automatiques, pour un risque précis. Envoyez la branche, le pays et les capitaux assurés depuis la page Contact.', 'A facultative placement gives you capacity beyond your automatic capacity, for one specific risk. Send us the line, the country and the sums insured from the Contact page.'),
    f(d.accueil.traites.titre, '/contact?objet=traite', 'traite traites treaty treaties programme program aperiteur lead leader proportionnel proportional', 'AVENI-RE participe depuis 2005 aux programmes de réassurance de plusieurs compagnies, et est apériteur de certains en zone CIMA. Branches : automobile et responsabilité civile, marine, non marine.', 'AVENI-RE has taken part in the reinsurance programmes of several companies since 2005, and leads some of them in the CIMA zone. Lines: motor and liability, marine, non-marine.'),
    f(d.assistance.visites, '/assistance-technique', 'visite visites visit survey surveys ingenieur engineer audit inspection prevention securite safety site', 'Sur demande de la cédante, un ingénieur audite la sécurité du site, évalue sa vulnérabilité et recommande des mesures correctives.', 'At the ceding company’s request, an engineer audits the site’s safety, assesses how exposed it is and recommends corrective measures.'),
    f(d.assistance.cotation[0], '/assistance-technique#cotation', 'cotation cotations quote quotation tarif tarification price pricing prix avis technique', 'L’équipe technique analyse, structure et tarife les risques complexes : industriels, commerciaux et grands projets d’infrastructure.', 'The technical team analyses, structures and prices complex risks: industrial, commercial and major infrastructure projects.'),
    f(d.accueil.formations, '/assistance-technique#formations', 'formation formations training train course seminaire seminar webinaire webinar atelier workshop former apprendre learn', `Webinaires, séminaires et ateliers, chez vous ou dans nos locaux. Par exemple : ${liste(d.formations.slice(0, 4).map(x => bas(x[1])))}. Des formations à la carte sont possibles.`, `Webinars, seminars and workshops, at your offices or ours. For example: ${liste(d.formations.slice(0, 4).map(x => bas(x[1])))}. Tailored training is possible.`),
    f(d.contact.bureaux, '/contact', 'bureau bureaux office offices adresse address localisation location ou where trouver find situe ville', `Quatre bureaux : ${liste(BUREAUX.map(x => `${x.ville} (${c.globe.roles[x.role]})`))}. Les adresses sont sur la page Contact.`, `Four offices: ${liste(BUREAUX.map(x => `${x.ville} (${c.globe.roles[x.role]})`))}. The addresses are on the Contact page.`),
    ...BUREAUX.map(x => { const t = `${x.ville}, ${c.globe.roles[x.role]}${fr ? ' ' : ''}: ${x.adresse}.${x.responsable ? ` ${x.responsable}.` : ''}`; return f(x.ville, '/contact', `bureau office adresse address ${PAYS[x.ville]}`, t, t); }),
    f('Contact', '/contact', 'contact contacter telephone phone appeler call numero number mail email joindre reach parler talk humain human conseiller', `Par téléphone au ${CONTACT.tel}, par e-mail à ${CONTACT.email}, ou avec le formulaire de contact.`, `By phone on ${CONTACT.tel}, by email at ${CONTACT.email}, or with the contact form.`),
    f(d.contact.interlocuteurs, '/contact', 'interlocuteur contacts francophone anglophone english french speaking zone responsable commercial', INTERLOCUTEURS.map(i => `${d.contact.domaines[i.domaine]} : ${i.nom}, ${i.email}`).join('. ') + '.', INTERLOCUTEURS.map(i => `${d.contact.domaines[i.domaine]}: ${i.nom}, ${i.email}`).join('. ') + '.'),
    f(d.finances.notation, '/finances', 'notation note rating rated bloomfield solidite solvabilite strength', `Bloomfield note AVENI-RE ${NOTATION.long} à long terme et ${NOTATION.court} à court terme. ${d.finances.notationTexte}`, `Bloomfield rates AVENI-RE ${NOTATION.long} long term and ${NOTATION.court} short term. ${d.finances.notationTexte}`),
    f(d.finances.titre, '/finances', 'chiffre affaires primes premium premiums resultat profit bilan balance finances financier financial comptes accounts benefice etats statements revenue', `En 2024 : ${compte('primes')} millions de francs CFA de primes émises, un résultat net de ${compte('net')} millions et un bilan de ${compte('bilan')} millions.`, `In 2024: ${compte('primes')} million CFA francs of written premiums, a net profit of ${compte('net')} million and a balance sheet of ${compte('bilan')} million.`),
    f(d.finances.actionnariat, '/finances', 'actionnaire actionnaires actionnariat shareholder shareholders capital social proprietaire owner owns', `${d.finances.actionnariatTexte} Répartition : ${liste(CAPITAL.map(x => `${x.part} % ${d.finances.capital[x.cle].toLowerCase()}`))}.`, `${d.finances.actionnariatTexte} Breakdown: ${liste(CAPITAL.map(x => `${x.part}% ${d.finances.capital[x.cle].toLowerCase()}`))}.`),
    f(d.apropos.direction, '/a-propos', `direction management dirige dirigent runs run leads dirigeant directeur directrice director dg ceo chief executive pdg patron boss equipe team ${liste(DIRECTION.map(x => x.nom))}`, ...(Array(2).fill(`${liste(DIRECTION.map(x => `${x.nom} (${bas(roles[x.role])})`))}.`) as [string, string])),
    f(d.gouvernance.titre, '/a-propos/gouvernance', 'gouvernance governance conseil board administration comite committee president chairman statuts statutes charte', `Le conseil d’administration est présidé par ${CONSEIL.president} et s’appuie sur deux comités : ${liste(CONSEIL.comites.map(x => bas(d.gouvernance.comites[x.cle])))}.`, `The board is chaired by ${CONSEIL.president} and relies on two committees: ${liste(CONSEIL.comites.map(x => bas(d.gouvernance.comites[x.cle])))}.`),
    f(d.apropos.titre, '/a-propos', 'aveni presentation entreprise compagnie company creation founded fondee fondateur founder histoire history cima zone afrique africa asie asia moyen orient middle east pays countries', 'AVENI-RE a été créée à Abidjan le 25 octobre 2004. C’est la première compagnie de réassurance à capitaux privés de la zone CIMA. Elle couvre l’Afrique, le Moyen-Orient et l’Asie.', 'AVENI-RE was founded in Abidjan on 25 October 2004. It is the first privately owned reinsurer in the CIMA zone. It covers Africa, the Middle East and Asia.'),
    f(d.engagements.titre, '/engagements', 'rse csr esg environnement environment climat climate social femme women ecole school carbone carbon engagement commitment durable sustainable', '30 % de femmes dans l’effectif avec un objectif de 50 % d’ici 2028, 30 % du portefeuille sous critères ESG visés pour 2027, et un programme à l’étude pour 500 000 petits planteurs.', 'Women make up 30% of the workforce, with a target of 50% by 2028. 30% of the portfolio should be under ESG criteria by 2027, and a programme for 500,000 smallholder farmers is being studied.'),
    f(c.menu.drones, '/drones', 'assurer insure insured insuring assurance couvrir drone drones uav', 'Oui, un drone s’assure : responsabilité civile, dommages à l’appareil et marchandises transportées. AVENI-RE aide les assureurs africains à créer ces produits.', 'Yes, a drone can be insured: third-party liability, damage to the aircraft and cargo. AVENI-RE helps African insurers create these products.'),
    ...d.drones.faq.map(([q, r]) => f(q, '/drones', 'drone drones uav', r, r)),
    ...ACTUALITES.map(a => { const x = enLangue(a, l), t = `${x.dateTexte}. ${x.chapo}`; return f(x.titre, `/actualites/${a.slug}`, `neuf neuve recent actualite actualites news nouvelle latest ${x.titre}`, t, t); }),
  ];
}

const VIDES = new Set('les des une est que qui pour dans avec sur vos nos votre notre quelle quel quelles quels sont comment puis peut vous nous avez etes elle aux par plus avoir faire veux voudrais bonjour bonsoir svp votres cette ces proposez the and for are you your our what which how can does have has with from this that there hello please who tell about offer'.split(' '));
const jetons = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(/[^a-z0-9]+/).filter(m => (m.length > 2 || m === 'rc' || m === 'dg') && !VIDES.has(m)).map(m => m.length > 4 ? m.replace(/[sx]$/, '') : m);
const indexer = (l: Langue) => construire(l).map(f => ({ f, titre: new Set(jetons(f.titre)), mots: new Set(jetons(f.mots)), texte: new Set(jetons(f.texte)) }));
const INDEX = { fr: indexer('fr'), en: indexer('en') };
export const fiches = (l: Langue) => INDEX[l].map(i => i.f);

export function chercher(l: Langue, question: string, max = 2): Fiche[] {
  // Un mot présent dans peu de fiches compte davantage.
  const poids = (m: string) => 1 / Math.sqrt(1 + INDEX[l].filter(i => i.titre.has(m) || i.mots.has(m)).length);
  const q = [...new Set(jetons(question))];
  const notes = INDEX[l].map(i => ({ f: i.f, n: q.reduce((s, m) => s + (i.titre.has(m) ? 5 : i.mots.has(m) ? 4 : i.texte.has(m) ? 1 : 0) * poids(m), 0) })).filter(x => x.n >= .9).sort((a, b) => b.n - a.n);
  return notes.filter(x => x.n >= notes[0].n * .6).slice(0, max).map(x => x.f);
}

/** Questions proposées à l'ouverture, avec leur réponse déjà prête. */
export const suggestions = (l: Langue): Suggestion[] => dico(l).api.idees.map(question => { const r = chercher(l, question, 1); return { question, reponse: r[0]?.texte ?? '', liens: r.map(f => ({ nom: f.titre, href: f.href })) }; }).filter(s => s.reponse);
